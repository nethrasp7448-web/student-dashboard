function changeName() {
    let newName = prompt("Enter your name:");
    if (newName) {
        localStorage.setItem("student", newName);
        updateNames();
    }
}

function updateNames() {
    const name = localStorage.getItem("student") || "Student";
    const welcomeEl = document.getElementById("welcome");
    if (welcomeEl) welcomeEl.innerText = "Welcome back, " + name;
    
    const usernameEl = document.getElementById("username");
    if (usernameEl) usernameEl.innerText = name;
    
    const settingsName = document.getElementById("settings-name");
    if (settingsName) settingsName.innerText = name;
}

// Initialize on page load
updateNames();