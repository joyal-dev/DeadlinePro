document.getElementById("taskForm")
.addEventListener("submit", async (e) => {
  e.preventDefault();

  const leadTimes = document
    .getElementById("leadTimes")
    .value.split(",")
    .map(n => parseInt(n.trim()));

  const data = {
    name: name.value,
    email: email.value,
    taskTitle: taskTitle.value,
    dueDate: dueDate.value,
    timezone: timezone.value,
    leadTimes
  };

  await fetch("/add-task", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  alert("Task Added!");
});