const activities = [
  "Go to the gym",
  "Study JavaScript",
  "Cook dinner",
  "Go for a walk",
  "Read a book",
];
let button = document.getElementById("submitBtn");
button.addEventListener("click", () => {
  let random = Math.floor(Math.random() * activities.length);
  let activity = activities[random];
  alert(`You should ${activity}!`);
});
