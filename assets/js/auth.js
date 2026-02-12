import { supabase } from "./supabase.js";

async function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorEl = document.getElementById("error");

    errorEl.innerText = "";

    if (!username || !password) {
        errorEl.innerText = "Username & password wajib diisi";
        return;
    }

    try {
        const { data, error } = await supabase
            .from("users")
            .select("*")
            .eq("username", username)
            .eq("password", password)
            .single();

        if (error || !data) {
            errorEl.innerText = "Username atau password salah";
            return;
        }

        // simpan session
        localStorage.setItem("valentine_user", JSON.stringify({
            id: data.id,
            username: data.username,
            message: data.message
        }));

        window.location.href = "dashboard.html";

    } catch (err) {
        console.error(err);
        errorEl.innerText = "Terjadi kesalahan";
    }
}

window.login = login;
