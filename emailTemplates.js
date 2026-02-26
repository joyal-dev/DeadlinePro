exports.reminderTemplate = (data) => {
  return `
    <h2>Hello ${data.name},</h2>
    <p>This is a reminder for:</p>
    <h3>${data.taskTitle}</h3>
    <p><strong>Due Date:</strong> 
    ${new Date(data.dueDate).toLocaleString()} (${data.timezone})
    </p>
    <p>Please complete before the deadline.</p>
    <br/>
    <p>Reply DONE to stop reminders.</p>
  `;
};

exports.dailyDigestTemplate = (name, tasks) => {
  const list = tasks.map(task =>
    `<li>${task.taskTitle} - 
    ${new Date(task.dueDate).toLocaleString()}</li>`
  ).join("");

  return `
    <h2>Good Morning ${name},</h2>
    <p>Here are your upcoming deadlines:</p>
    <ul>${list}</ul>
  `;
};