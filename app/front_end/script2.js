async function Add() {
    let job = document.querySelector('.job-text').value;
    let username = localStorage.getItem("username");
    console.log(username);
    if (!job) {
        alert('Không bỏ trống!');
        return;
    }

    const options = {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({ username, job})
    }

    const res = await fetch("http://localhost:3000/Users/jobs", options);
    if (!res.ok) {
        console.log("Lỗi server", res.status);
        return;
    }
    let data;
    try {
        data = res.json();
    } catch {
        console.error("Lỗi");
        return;
    }

    if (!data || data.length === 0) {
        console.error("Lỗi khi thêm");
    }
    else {
        console.log("THêm thành công!");
    }
}

async function LoadJobs() {
    let username = localStorage.getItem('username');
    console.log(username);
    
    const options = {
        method: "GET",
        headers: { "Content-Type" : "application/json"}
    }

    const res = await fetch(`http://localhost:3000/jobs?username=${username}`, options);
    if (!res.ok) {
        console.error("Lỗi hệ thống!", res.status);
        return;
    }

    let data;
    try {
        data = await res.json();
    }
    catch {
        console.log("Lỗi!");
        return;
    }

    let ul = document.querySelector('ul');
    let i = 1;
    data.forEach(j => {
        let li = document.createElement('li');
        li.innerText = i++ + ". " + j.job;
        console.log(li)
        ul.appendChild(li);
    })
}
LoadJobs();

const input = document.querySelector('.job-text');
input.addEventListener('input', function () {
    if (this.value.length == 30) {
        alert("Tối đa 30 kí tự");
        this.value = "";
    }
})

const ul = document.querySelector('ul');

ul.addEventListener('mouseover', function (e) {
    if (e.target.tagName === "LI")
        e.target.classList.add('choice');
})
ul.addEventListener('mouseout', function (e) {
    if (e.target.tagName === "LI")
        e.target.classList.remove('choice');
})
ul.addEventListener('click', function (e) {
    ul.querySelectorAll("li").forEach(li => li.classList.remove('select'));

    if (e.target.tagName === "LI")
        e.target.classList.add('select');
})

