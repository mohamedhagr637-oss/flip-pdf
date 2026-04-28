function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "team" && pass === "12345") {
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText = "❌ اسم المستخدم أو كلمة السر غير صحيحة";
    }
}