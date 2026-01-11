document.getElementById("resumeForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const file = document.getElementById("resume").files[0];
    const message = document.getElementById("message");

    if (!file) {
        message.textContent = "Please select a resume file";
        message.style.color = "red";
        return;
    }

    const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (!allowedTypes.includes(file.type)) {
        message.textContent = "Only PDF or DOC files are allowed";
        message.style.color = "red";
        return;
    }

    message.textContent = "Resume uploaded successfully!";
    message.style.color = "green";
});
