const cron = require("node-cron");
const Task = require("./models/Task");
const { sendEmail } = require("./emailService");
const { dailyDigestTemplate } = require("./emailTemplates");

cron.schedule("0 8 * * *", async () => {
  console.log("Running 8AM deadline check...");

  const tasks = await Task.find({
    completed: false,
    replied: false
  });

  const today = new Date();
  const userBatch = {};

  for (let task of tasks) {

    const diffDays = Math.ceil(
      (task.dueDate - today) / (1000 * 60 * 60 * 24)
    );

    if (
      task.leadTimes.includes(diffDays) &&
      !task.remindersSent.includes(diffDays)
    ) {

      if (!userBatch[task.email]) {
        userBatch[task.email] = [];
      }

      userBatch[task.email].push(task);

      task.remindersSent.push(diffDays);
      await task.save();
    }
  }

  for (let email in userBatch) {
    const tasks = userBatch[email];
    const html = dailyDigestTemplate(tasks[0].name, tasks);

    await sendEmail(email, "Daily Deadline Digest", html);
  }

});