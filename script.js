const mediaItems = [
  {
    title: "Regional Economic Outlook Signals Recovery Through Digital Trade",
    description:
      "Analysts report renewed growth momentum as cross-border e-commerce and digital payments expand.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/story/economic-outlook",
    category: "Business",
  },
  {
    title: "Inside the Smart City Blueprint: Mobility, Data, and Public Services",
    description:
      "A closer look at how urban planners combine real-time infrastructure data with citizen services.",
    image:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/story/smart-city-blueprint",
    category: "Technology",
  },
  {
    title: "Weekend Brief: The Creators Building Independent Video Channels",
    description:
      "Small production teams are redefining audience engagement with short-form explainers and live formats.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/story/creator-video-channels",
    category: "Media",
  },
  {
    title: "Climate Desk: Coastline Communities Pilot New Adaptation Funding",
    description:
      "New partnerships between local governments and NGOs focus on flood mitigation and resilient housing.",
    image:
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/story/climate-funding",
    category: "Environment",
  },
  {
    title: "Sports Business Tracker: Streaming Rights Deals Continue to Climb",
    description:
      "League executives highlight international distribution as the key driver of next season's growth.",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/story/streaming-rights",
    category: "Sports",
  },
  {
    title: "Market Snapshot: Renewable Investments Draw Fresh Institutional Capital",
    description:
      "Fund managers cite stable policy frameworks and long-horizon returns in energy transition projects.",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80",
    url: "https://example.com/story/renewable-investments",
    category: "Business",
  },
];

const cardsGrid = document.getElementById("cards-grid");
const template = document.getElementById("news-card-template");
const filterGroup = document.getElementById("filter-group");
const heroTitle = document.getElementById("hero-title");
const heroDescription = document.getElementById("hero-description");
const heroLink = document.getElementById("hero-link");
const heroShare = document.getElementById("hero-share");

const categories = ["All", ...new Set(mediaItems.map((item) => item.category))];
let activeCategory = "All";

const buildShareLinks = (url, text) => ({
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
});

function openShareMenu(item) {
  const links = buildShareLinks(item.url, item.title);
  const choice = window.prompt("Share via: facebook | telegram | twitter | linkedin", "twitter");
  if (!choice) return;
  const key = choice.toLowerCase().trim();
  if (links[key]) {
    window.open(links[key], "_blank", "noopener,noreferrer");
  }
}

async function copyLink(url, button) {
  try {
    await navigator.clipboard.writeText(url);
    const originalText = button.textContent;
    button.textContent = "Copied!";
    setTimeout(() => {
      button.textContent = originalText;
    }, 1200);
  } catch {
    alert("Unable to copy. Please copy manually: " + url);
  }
}

function renderCards() {
  cardsGrid.innerHTML = "";
  const filtered =
    activeCategory === "All"
      ? mediaItems
      : mediaItems.filter((item) => item.category === activeCategory);

  filtered.forEach((item) => {
    const node = template.content.firstElementChild.cloneNode(true);
    const thumbLink = node.querySelector(".thumb-link");
    const thumb = node.querySelector(".thumb");
    const tag = node.querySelector(".tag");
    const title = node.querySelector(".news-title");
    const description = node.querySelector(".news-description");
    const readMore = node.querySelector(".read-more");
    const shareButton = node.querySelector(".card-share");
    const copyButton = node.querySelector(".copy-link");

    thumb.src = item.image;
    thumb.alt = `${item.title} thumbnail`;
    thumbLink.href = item.url;
    tag.textContent = item.category;
    title.textContent = item.title;
    description.textContent = item.description;
    readMore.href = item.url;

    shareButton.addEventListener("click", () => openShareMenu(item));
    copyButton.addEventListener("click", () => copyLink(item.url, copyButton));

    cardsGrid.appendChild(node);
  });
}

function renderFilters() {
  filterGroup.innerHTML = "";
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    if (category === activeCategory) button.classList.add("active");
    button.textContent = category;
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderCards();
    });
    filterGroup.appendChild(button);
  });
}

function initHero() {
  const featured = mediaItems[0];
  heroTitle.textContent = featured.title;
  heroDescription.textContent = featured.description;
  heroLink.href = featured.url;
  heroShare.addEventListener("click", () => openShareMenu(featured));
}

function initGlobalShareButtons() {
  const shareTargets = {
    facebook: "https://www.facebook.com/sharer/sharer.php?u=",
    telegram: "https://t.me/share/url?url=",
    twitter: "https://twitter.com/intent/tweet?url=",
    linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=",
  };

  document.querySelectorAll(".social-nav a").forEach((link) => {
    const platform = link.textContent.toLowerCase();
    if (!shareTargets[platform.replace("/x", "")]) return;

    link.addEventListener("click", (event) => {
      event.preventDefault();
      const shareUrl = `${shareTargets[platform.replace("/x", "")]}${encodeURIComponent(window.location.href)}`;
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    });
  });
}

function initMobileNav() {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("site-nav");

  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
}

function initFooterYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

initHero();
renderFilters();
renderCards();
initGlobalShareButtons();
initMobileNav();
initFooterYear();
