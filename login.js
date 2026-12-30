const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const roleSelect = document.getElementById("role");
const messageEl = document.getElementById("message");

function showMessage(text, type) {
    messageEl.textContent = text;
    messageEl.className = type;
}

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    const role = roleSelect.value;

    if (!username || !password || !role) {
        showMessage("Please fill in all fields and select a role.", "error");
        return;
    }

    // Placeholder until you provide the exact login details / verification rules
    showMessage(`Form submitted for ${username} (${role}).`, "success");
});
