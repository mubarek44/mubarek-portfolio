// =======================
// TYPING EFFECT
const text = "Hi, I'm mubarek 👋";
let i = 0;

function typeEffect() {
    if (document.getElementById("typing")) {
        if (i < text.length) {
            document.getElementById("typing").innerHTML += text.charAt(i);
            i++;
            setTimeout(typeEffect, 50);
        }
    }
}

// =======================
// NAVIGATION
function goToPage(page) {
    window.location.href = page;
}

// =======================
// VIEW COUNTER
function increaseViews(id) {
    let views = localStorage.getItem(id) || 0;
    views++;
    localStorage.setItem(id, views);
    document.getElementById(id).innerText = "Views: " + views;
}

// =======================
// LOAD VIEWS
function loadViews() {
    document.querySelectorAll("[data-id]").forEach(el => {
        let id = el.getAttribute("data-id");
        let views = localStorage.getItem(id) || 0;
        el.innerText = "Views: " + views;
    });
}

// =======================
// VIDEO PREVIEW
function previewVideo(video) {
    video.play();
}

function stopPreview(video) {
    video.pause();
    video.currentTime = 0;
}

// =======================
// FOLLOW SYSTEM (🔥)
function followUser() {
    let count = localStorage.getItem("followers") || ....;
    count++;
    localStorage.setItem("followers", count);

    document.getElementById("followers").innerText = count + " followers";
    alert("You followed mubarek 🔥");
}

// =======================
// LOAD FOLLOWERS
function loadFollowers() {
    let count = localStorage.getItem("followers") || ....;
    document.getElementById("followers").innerText = count + " followers";
}

// =======================
// VIDEO POPUP PLAYER
function openVideo() {
    document.getElementById("popup").style.display = "flex";
}

function closeVideo() {
    document.getElementById("popup").style.display = "none";
}

// =======================
// ON LOAD
window.onload = function () {
    typeEffect();
    loadViews();
    if (document.getElementById("followers")) {
        loadFollowers();
    }
};