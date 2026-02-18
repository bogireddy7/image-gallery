const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".img-card");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

// Filter
buttons.forEach(button => {
  button.addEventListener("click", () => {

    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    cards.forEach(card => {
      if(filter === "all" || card.getAttribute("data-category") === filter){
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });

  });
});

// Lightbox
cards.forEach(card => {
  card.addEventListener("click", () => {
    const imgSrc = card.querySelector("img").src;
    lightboxImg.src = imgSrc;
    lightbox.classList.add("show");
  });
});

closeBtn.addEventListener("click", () => {
  lightbox.classList.remove("show");
});

lightbox.addEventListener("click", (e) => {
  if(e.target === lightbox){
    lightbox.classList.remove("show");
  }
});
