// Elements
const uploadBtn = document.getElementById("uploadBtn");
const homeBtn = document.getElementById("homeBtn");
const profileBtn = document.getElementById("profileBtn");

const uploadSection = document.getElementById("uploadSection");
const feed = document.getElementById("feed");
const profileSection = document.getElementById("profileSection");
const profileFeed = document.getElementById("profileFeed");
const postCount = document.getElementById("postCount");

const photoInput = document.getElementById("photoInput");
const captionInput = document.getElementById("captionInput");
const postBtn = document.getElementById("postBtn");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

// Navigation
function showSection(section) {
  uploadSection.classList.add("hidden");
  feed.classList.add("hidden");
  profileSection.classList.add("hidden");

  document.querySelectorAll(".nav-btn").forEach(btn => btn.classList.remove("active"));
  
  if (section === "home") {
    feed.classList.remove("hidden");
    homeBtn.classList.add("active");
  } else if (section === "upload") {
    uploadSection.classList.remove("hidden");
    uploadBtn.classList.add("active");
  } else if (section === "profile") {
    profileSection.classList.remove("hidden");
    profileBtn.classList.add("active");
  }
}

homeBtn.addEventListener("click", () => showSection("home"));
uploadBtn.addEventListener("click", () => showSection("upload"));
profileBtn.addEventListener("click", () => showSection("profile"));

// Render Posts
function renderFeed() {
  feed.innerHTML = "";
  posts.forEach((post, index) => {
    const postEl = document.createElement("div");
    postEl.classList.add("post");
    postEl.innerHTML = `
      <img src="${post.image}" alt="post image">
      <div class="post-content">
        <p class="caption">${post.caption}</p>
        <span class="like-btn" onclick="likePost(${index})">❤️ ${post.likes} Likes</span>
      </div>
    `;
    feed.appendChild(postEl);
  });
}

function renderProfile() {
  profileFeed.innerHTML = "";
  posts.forEach(post => {
    const img = document.createElement("img");
    img.src = post.image;
    profileFeed.appendChild(img);
  });
  postCount.textContent = posts.length;
}

// Like Post
function likePost(index) {
  posts[index].likes++;
  savePosts();
  renderFeed();
}

// Upload Post
postBtn.addEventListener("click", () => {
  const file = photoInput.files[0];
  const caption = captionInput.value.trim();

  if (!file || !caption) {
    alert("Please add both an image and caption.");
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const newPost = {
      image: e.target.result,
      caption,
      likes: 0,
      date: new Date().toISOString()
    };
    posts.unshift(newPost);
    savePosts();
    renderFeed();
    renderProfile();
    photoInput.value = "";
    captionInput.value = "";
    showSection("home");
  };
  reader.readAsDataURL(file);
});

function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

// Initialize
renderFeed();
renderProfile();
showSection("home");
