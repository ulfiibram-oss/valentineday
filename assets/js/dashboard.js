import { supabase } from "./supabase.js";

async function init() {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
        console.log("⚠️ No user signed in, redirecting to login...");
        window.location.href = "index.html";
        return;
    }

    console.log("✅ User signed in:", session.user.email);

    try {
        const { data, error } = await supabase
            .from("users")
            .select("displayName, message")
            .eq("email", session.user.email)
            .single();

        if (error || !data) {
            console.error("❌ No user document found for:", session.user.email);
            document.getElementById("welcome").innerText = "Welcome!";
            document.getElementById("message").innerText =
                "Your profile is not set up yet.";
            return;
        }

        console.log("✅ User data loaded:", data);

        document.getElementById("welcome").innerText =
            "Happy Valentine, " + data.displayName + " 💕";

        document.getElementById("message").innerText =
            data.message || "You are loved ❤️";

    } catch (error) {
        console.error("❌ Error loading user data:", error.message);
        document.getElementById("welcome").innerText = "Welcome!";
        document.getElementById("message").innerText =
            "Error loading your message. Check console.";
    }
}

async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
        console.error("❌ Logout error:", error.message);
        return;
    }
    console.log("✅ Signed out successfully");
    window.location.href = "index.html";
}

window.logout = logout;

init();