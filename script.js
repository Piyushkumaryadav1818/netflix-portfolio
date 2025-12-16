document.getElementById("getStarted").onclick = () => {
  alert("Welcome! Thanks for visiting my portfolio 🚀");
};

document.querySelectorAll(".card").forEach(card => {
  card.onclick = () => {
    alert("Project details coming soon!");
  };
});
