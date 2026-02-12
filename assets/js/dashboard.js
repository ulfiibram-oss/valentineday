import { supabase } from "./supabase.js";

function init() {
    const user = JSON.parse(localStorage.getItem("valentine_user"));

    if (!user) {
        console.log("⚠️ No login session, redirecting...");
        window.location.href = "index.html";
        return;
    }

    console.log("✅ Logged in as:", user.username);

    document.getElementById("welcome").innerText =
        "Happy Valentine, " + user.username + " 💕";

    document.getElementById("message").innerText =
        user.message || "You are loved ❤️";
}

function logout() {
    localStorage.removeItem("valentine_user");
    window.location.href = "index.html";
}

window.logout = logout;

init();
