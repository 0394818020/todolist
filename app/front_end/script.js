const username = document.getElementById("username");
const confirmInput = document.getElementById("confirmPassword");
const passwordInput = document.getElementById("password");
const matchText = document.getElementById("match");
const strengthText = document.getElementById("strength");
const button = document.getElementById("button");


var acceptPas = false;
var acceptUser = false;

//Register-checking
passwordInput.addEventListener("input", function(){
    const password = passwordInput.value;

    if (/\s/.test(password)) {
        strengthText.textContent = "Mật khẩu không được chứa dấu cách";
        strengthText.style.background = "red";
        strengthText.style.color = "white";
        return;
    }

    let strength = 0;

    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    if (password.length === 0) {
        strengthText.textContent = "Chưa nhập mật khẩu";
        strengthText.style.background = "transparent";
    }
    else if (strength <= 2) {
        strengthText.textContent = "Yếu";
        strengthText.style.background = "red";
        strengthText.style.color = "white";
    }
    else if (strength == 3 || strength == 4) {
        strengthText.textContent = "Trung bình";
        strengthText.style.background = "orange";
        strengthText.style.color = "white";
    }
    else {
        strengthText.textContent = "Mạnh";
        strengthText.style.background = "green";
        strengthText.style.color = "white";
    }
    if (username.value.length > 1)
        acceptUser = true;
})

confirmInput.addEventListener("input", function() {
    if (confirmInput.value === passwordInput.value) {
        matchText.textContent = "Mật khẩu khớp";
        matchText.style.background = "lightgreen";
        button.disabled = false;
        acceptPas = true;
    }
    else {
        matchText.textContent = "Mật khẩu chưa khớp";
        matchText.style.background  = "red";
        button.disabled = true;
    }
})


//Register
async function Register() {
    var username = document.querySelector('#username').value;
    var password = document.querySelector('#confirmPassword').value;
    const pmApi = "http://localhost:3000/Register";

    if (username.length <= 0 || password.length <= 0) {
        alert('Vui lòng không để trống!');
        return;
    }

    const new_User = {
        "username" : username,
        "password" : password
    }

    let existed = await Existed(username, pmApi);

    if (acceptPas && acceptUser) {
        if (existed) {
            alert("Tên đăng nhập đã tồn tại!");
            return;
        }
        else {
            Insert(new_User, pmApi);
        }
    }
}

async function Existed(username, api) {
    const query = api + `?username=${username}`;

    const options = {
        method: 'GET',
        headers: {"Content-Type" : "application/json"}
    }

    const res = await fetch(query, options);
    const data = await res.json();

    return data.length > 0;
}

async function Insert(user, api) {
    const options = {
        method: 'POST',
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify(user)
    }

    const res = await fetch(api, options);

    if (!res.ok) {
        console.error("Lỗi hệ thống!", res.status);
        return;
    }
    let data;
    try {
    data = await res.json();
        console.log("Res: ", data);
    } catch (err) {
        console.log(err);
        return;
    }
    alert("Đăng ký thành công!");
    window.location.reload();
}
//Display
const login = document.querySelector('.container-login');
const register = document.querySelector('.container-register');

function showLogin() {
    register.style.display = "none";
    login.style.display = "block";
}

function showRegister () {
    register.style.display = "block";
    login.style.display = "none";
}

//Login
async function auThication () {
    const username = document.querySelector('.l-username').value;
    const password = document.querySelector('.l-password').value;
    const pmApi = "http://localhost:3000/Users";

    if (username.length > 0 && password.length > 0)
        await checkUser(username, password, pmApi);
    else {
        alert('Vui lòng không để trống!')
    }
}

async function checkUser (username, password, api) {
    const options = {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({ username, password})
    }

    const res = await fetch(api, options);
    
    if (!res.ok) {
        console.error("Sever Lỗi", res.status);
        return;
    }

    let data;
    try {
        data = await res.json();
    } catch {
        console.error("Lỗi");
        return;
    }

    if (!data || data.length === 0) {
        console.log("Đăng nhập thất bại");
    } else {
        alert('Đăng nhập thành công!');
        localStorage.setItem("username", username);
        window.location.href = "app.html";
    }
}