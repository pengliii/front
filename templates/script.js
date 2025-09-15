document.getElementById("togglePwd").addEventListener("click", function() {
    const pwd = document.getElementById("password");
    const icon = document.getElementById("togglePwd");

    if (pwd.type === "password") {
        pwd.type = "text";
        icon.textContent = "🐵"; // 開眼
    } else {
        pwd.type = "password";
        icon.textContent = "🙈"; // 閉眼
    }
});

document.getElementById("loginBtn").addEventListener("click", function() {
    const email = document.querySelector('input[name="email"]').value;
    const password = document.querySelector('input[name="password"]').value;

    fetch('/login', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email, password})  
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        if (data.success) {
            alert("登入成功！");
        } else {
            alert(data.message);  // 直接顯示後端回傳的錯誤訊息
        }
    })
    .catch(err => {
        console.error(err);
        alert("伺服器錯誤，請稍後再試");
    });
});