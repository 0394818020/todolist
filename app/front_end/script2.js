const lch = "http://localhost:3000/Users";
const buttons = document.querySelectorAll('.submit');

async function Add() {
    let job = document.querySelector('.job-text').value;
    let username = localStorage.getItem("username");
    if (!job) {
        alert('Không bỏ trống!');
        return;
    }

    const options = {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({ username, job})
    }

    const res = await fetch(lch + "/jobs", options);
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
        LoadJobs();
    }
}

function getItem() {
    const task_selected = document.querySelector('.select');

    if (task_selected)
        return task_selected.getAttribute("id");
}

async function Submit() {
    const username = localStorage.getItem("username");
    const job_id = getItem();

    const options = {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({username, job_id})
    }

    const res = await fetch(lch + "/submit", options);
    if (!res.ok) {
        console.error("Lỗi hệ thống f");
        return;
    }
    Delete();
}

async function Delete() {
    const job_id = getItem();

    const res = await fetch(lch + `/delete/${job_id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        }
    });
    if (!res.ok) {
        console.error("Lỗi hệ thống!");
        return;
    }
    LoadJobs();
    
}

async function LoadJobs() {
    let username = localStorage.getItem('username');
    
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

    ul.textContent = "";
    let i = 1;
    data.forEach(j => {
        let li = document.createElement('li');
        
        li.textContent = i++ +". " + j.job;
        li.setAttribute("id", j.job_id);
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

    if (e.target.tagName === "LI") {
        e.target.classList.add('select');
    }
    getItem();
})

