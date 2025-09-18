// Simple interactivity: dark mode toggle
document.addEventListener("DOMContentLoaded", () => {
  const button = document.createElement("button");
  button.textContent = "Toggle Dark Mode";
  button.style.margin = "10px";
  document.querySelector("header").appendChild(button);

  button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
});