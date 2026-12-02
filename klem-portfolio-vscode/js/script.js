const menu=document.getElementById('menu'),links=document.getElementById('navlinks');
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰'});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();
// Replace this with your real email address before publishing.
const PORTFOLIO_EMAIL='your-email@example.com';
document.getElementById('contactForm').addEventListener('submit',e=>{
 e.preventDefault();
 const n=document.getElementById('name').value.trim(), em=document.getElementById('email').value.trim(), m=document.getElementById('message').value.trim();
 if(PORTFOLIO_EMAIL==='your-email@example.com'){document.getElementById('formNote').textContent='Please replace your-email@example.com in the HTML with your actual email address first.';return;}
 location.href=`mailto:${PORTFOLIO_EMAIL}?subject=${encodeURIComponent('Portfolio inquiry from '+n)}&body=${encodeURIComponent('Name: '+n+'\nEmail: '+em+'\n\n'+m)}`;
});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));


/* KLEM PORTFOLIO - INTERACTIVE GALLERIES */

const klemPortfolioHome =
  document.getElementById("portfolio-home");

const klemPortfolioGallery =
  document.getElementById("portfolio-gallery");

const klemGalleryTitle =
  document.getElementById("portfolio-gallery-title");

const klemGalleryDescription =
  document.getElementById("portfolio-gallery-description");

const klemPortfolioImageGrid =
  document.getElementById("portfolio-image-grid");

/* Replace these sample paths with your actual images */
const klemPortfolioWorks = {
  identity: {
    title: "Identity Design",
    description: "Brand identity and logo design projects.",
    images: [
      {
        title: "This AI-generated visual is derived from an original work.",
        image: "assets/portfolio/Identity Design.jpg"
      },

    ]
  },

  annual: {
    title: "Annual Report",
    description: "Annual reports and publication projects.",
    images: [
      {
        title: "This AI-generated visual is derived from an original work.",
        image: "assets/portfolio/Annual Report Designs.jpg"
      },
 
    ]
  },

  events: {
    title: "Event Visuals",
    description: "Event posters, banners and campaign visuals.",
    images: [
      {
        title: "This AI-generated visual is derived from an original work.",
        image: "assets/portfolio/Event Visuals.jpg"
      },

    ]
  },

  layout: {
    title: "Layout System",
    description: "Editorial layouts and publication design.",
    images: [
      {
        title: "This AI-generated visual is derived from an original work.",
        image: "assets/portfolio/Layout System.png"
      },

    ]
  },

  infographic: {
    title: "Info Graphic",
    description: "Infographics and visual information design.",
    images: [
      {
        title: "This AI-generated visual is derived from an original work.",
        image: "assets/portfolio/InfoGraphic Design.jpg"
      },
    ]
  },

  digital: {
    title: "Digital Design",
    description: "Digital graphics and social media designs.",
    images: [
      {
        title: "This AI-generated visual is derived from an original work.",
        image: "assets/portfolio/Digital Design.jpg"
      },
 
    ]
  }
};

function klemOpenPortfolioGallery(category) {
  const selectedWork = klemPortfolioWorks[category];

  if (!selectedWork) return;

  klemGalleryTitle.textContent = selectedWork.title;
  klemGalleryDescription.textContent =
    selectedWork.description;

  klemPortfolioImageGrid.innerHTML = "";

  selectedWork.images.forEach((work) => {
    const card = document.createElement("article");
    card.className = "portfolio-image-card";

    const image = document.createElement("img");
    image.src = work.image;
    image.alt = work.title;
    image.loading = "lazy";

    const title = document.createElement("h3");
    title.textContent = work.title;

    card.appendChild(image);
    card.appendChild(title);

    klemPortfolioImageGrid.appendChild(card);
  });

  klemPortfolioHome.hidden = true;
  klemPortfolioGallery.hidden = false;

  document.getElementById("portfolio").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

function klemBackToPortfolio() {
  klemPortfolioGallery.hidden = true;
  klemPortfolioHome.hidden = false;

  document.getElementById("portfolio").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* Make each portfolio tile clickable */
document.querySelectorAll(".work-tile[data-gallery]")
  .forEach((tile) => {
    tile.addEventListener("click", () => {
      klemOpenPortfolioGallery(tile.dataset.gallery);
    });
  });

/* Back button */
document.getElementById("portfolio-back")
  .addEventListener("click", klemBackToPortfolio);
