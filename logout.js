window.addEventListener("DOMContentLoaded", (event) => {
    event.preventDefault();
    const logoutButton = document.getElementById('logout');
    if (logoutButton) {
        logoutButton.addEventListener('click', function(){
            chrome.storage.local.set({ is_login: false, email: "", password: "" }).then(() => {
                window.location.replace("login.html");
            });
        });
    }
});