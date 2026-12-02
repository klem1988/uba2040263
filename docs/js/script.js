const menu = document.getElementById("menu"),
  links = document.getElementById("navlinks");
menu.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "✕" : "☰";
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "☰";
  }),
);
document.getElementById("year").textContent = new Date().getFullYear();
// Replace this with your real email address before publishing.
const PORTFOLIO_EMAIL = "your-email@example.com";
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const n = document.getElementById("name").value.trim(),
    em = document.getElementById("email").value.trim(),
    m = document.getElementById("message").value.trim();
  if (PORTFOLIO_EMAIL === "your-email@example.com") {
    document.getElementById("formNote").textContent =
      "Please replace your-email@example.com in the HTML with your actual email address first.";
    return;
  }
  location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${encodeURIComponent("Portfolio inquiry from " + n)}&body=${encodeURIComponent("Name: " + n + "\nEmail: " + em + "\n\n" + m)}`;
});
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
});

/* KLEM PORTFOLIO - DIRECT IMAGE VIEWER */

const portfolioTileImages = {
  identity: "assets/portfolio/Identity Design.jpg",
  annual: "assets/portfolio/Annual Report Designs.jpg",
  events: "assets/portfolio/Event Visuals.jpg",
  layout: "assets/portfolio/Layout System.png",
  infographic: "assets/portfolio/InfoGraphic Design.jpg",
  digital: "assets/portfolio/Digital Design.jpg"
};

/* Create image viewer */

const imageViewer = document.createElement("div");
imageViewer.className = "klem-image-viewer";
imageViewer.hidden = true;

const imageViewerImage = document.createElement("img");
imageViewerImage.alt = "";

const imageViewerClose = document.createElement("button");
imageViewerClose.className = "klem-viewer-close";
imageViewerClose.textContent = "×";
imageViewerClose.setAttribute("aria-label", "Close image");

imageViewer.appendChild(imageViewerImage);
imageViewer.appendChild(imageViewerClose);

document.body.appendChild(imageViewer);

/* Open selected image */

function klemOpenPortfolioGallery(category) {
  const imagePath = portfolioTileImages[category];

  if (!imagePath) return;

  imageViewerImage.src = imagePath;
  imageViewerImage.alt = category + " design";

  imageViewer.hidden = false;
  document.body.style.overflow = "hidden";
}

/* Make tiles clickable */

document.querySelectorAll(".work-tile[data-gallery]")
  .forEach((tile) => {
    tile.addEventListener("click", (event) => {
      event.preventDefault();

      klemOpenPortfolioGallery(tile.dataset.gallery);
    });
  });

/* Close viewer */

function klemClosePortfolioViewer() {
  imageViewer.hidden = true;
  imageViewerImage.src = "";
  document.body.style.overflow = "";
}

imageViewerClose.addEventListener("click", () => {
  klemClosePortfolioViewer();
});

imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) {
    klemClosePortfolioViewer();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    klemClosePortfolioViewer();
  }
});
