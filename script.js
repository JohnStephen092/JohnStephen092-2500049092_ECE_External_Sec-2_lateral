
// Getting HTML elements
let likeBtn = document.getElementById("likeBtn");
let likes = document.getElementById("likes");

let visitBtn = document.getElementById("visitBtn");
let visits = document.getElementById("visits");

let projectBtn = document.getElementById("projectBtn");
let projects = document.getElementById("projects");

let activityList = document.getElementById("activityList");

// Initial values
let likeCount = 0;
let visitCount = 0;
let projectCount = 0;

// Function to display activities
function addActivity(message) {
    let li = document.createElement("li");

    li.textContent = message;

    activityList.prepend(li);
}

// Like button click event
likeBtn.addEventListener("click", function() {

    if (likeCount === 0) {
        likeCount = 1;

        likeBtn.textContent = "Unlike ❤️";
        likeBtn.classList.add("liked");

        addActivity("You liked the portfolio");

    } else {
        likeCount = 0;

        likeBtn.textContent = "Like ❤️";
        likeBtn.classList.remove("liked");

        addActivity("You unliked the portfolio");
    }

    likes.textContent = likeCount;
});

// Profile visit event
visitBtn.addEventListener("click", function() {

    visitCount++;

    visits.textContent = visitCount;

    addActivity("You visited the profile");
});

// Project click event
projectBtn.addEventListener("click", function() {

    projectCount++;

    projects.textContent = projectCount;

    addActivity("You viewed a project");
});
