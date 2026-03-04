let likes = 0;


// LOGIN SYSTEM (Demo Only)
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;


  if (user && pass) {
    localStorage.setItem("loggedIn", "true");
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("app").style.display = "block";
  } else {
    alert("Enter username and password");
  }
}


function logout() {
  localStorage.removeItem("loggedIn");
  location.reload();
}


window.onload = function () {
  if (localStorage.getItem("loggedIn") === "true") {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("app").style.display = "block";
  }
};


// VIDEO SWITCH
function changeVideo(src, title) {
  const video = document.getElementById("mainVideo");
  video.src = src;
  video.play();
  document.getElementById("videoTitle").innerText = title;


  likes = 0;
  document.getElementById("likeCount").innerText = likes;
  document.getElementById("commentList").innerHTML = "";
}


// LIKE BUTTON
function likeVideo() {
  likes++;
  document.getElementById("likeCount").innerText = likes;
}


// COMMENTS
function addComment() {
  const input = document.getElementById("commentInput");
  const commentText = input.value;


  if (commentText !== "") {
    const li = document.createElement("li");
    li.innerText = commentText;
    document.getElementById("commentList").appendChild(li);
    input.value = "";
  }
}


// SEARCH
function searchVideos() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const videos = document.querySelectorAll(".video-item");


  videos.forEach(video => {
    const title = video.getAttribute("data-title").toLowerCase();
    video.style.display = title.includes(input) ? "block" : "none";
  });
}


// DARK MODE
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}