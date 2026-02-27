const taskForm = document.getElementById("taskForm");
const submitBtn = document.getElementById("submitBtn");
const notificationContainer = document.getElementById("notification-container");

function showNotification(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    const icon = type === "success" ? "✓" : "✕";
    
    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-message">${message}</span>
    `;

    notificationContainer.appendChild(toast);

    // Auto-remove after 4 seconds
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(100%)";
        toast.style.transition = "all 0.3s ease";
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

taskForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // UI Feedback: Start Loading
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = "<span>Adding...</span>";

    try {
        const leadTimesValue = document.getElementById("leadTimes").value;
        const leadTimes = leadTimesValue.split(",")
            .map(n => parseInt(n.trim()))
            .filter(n => !isNaN(n));

        const data = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            taskTitle: document.getElementById("taskTitle").value,
            dueDate: document.getElementById("dueDate").value,
            timezone: document.getElementById("timezone").value,
            leadTimes
        };

        const response = await fetch("/add-task", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (response.ok) {
            showNotification("Task added successfully!");
            taskForm.reset();
        } else {
            const error = await response.json();
            throw new Error(error.message || "Failed to add task");
        }
    } catch (err) {
        showNotification(err.message, "error");
    } finally {
        // UI Feedback: Stop Loading
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
    }
});