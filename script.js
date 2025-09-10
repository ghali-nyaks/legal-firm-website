// script.js

// Show "Back to Top" button when scrolling
let backToTop = document.createElement("button");
backToTop.innerText = "↑ Top";
backToTop.id = "backToTop";
document.body.appendChild(backToTop);

backToTop.style.position = "fixed";
backToTop.style.bottom = "20px";
backToTop.style.right = "20px";
backToTop.style.padding = "10px 15px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "5px";
backToTop.style.background = "gold";
backToTop.style.color = "black";
backToTop.style.cursor = "pointer";
backToTop.style.display = "none";
backToTop.style.fontWeight = "bold";

window.addEventListener("scroll", () => {
  if (window.scrollY > 200) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
