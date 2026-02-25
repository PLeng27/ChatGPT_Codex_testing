const profileData = {
  title: "The Phnom Penh Post",
  location: "Phnom Penh, Cambodia",
  tagline: '"The Most Trusted News Source in Cambodia"',
  logo: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=220&q=80",
};

const socialLinks = [
  {
    platform: "website",
    name: "Website",
    url: "https://example.com",
    icon: "🌐",
    color: "#eef2f7",
    iconTextColor: "#14294f",
  },
  {
    platform: "facebook",
    name: "Facebook",
    url: "https://facebook.com",
    icon: "f",
    color: "#1877f2",
  },
  {
    platform: "youtube",
    name: "YouTube",
    url: "https://youtube.com",
    icon: "▶",
    color: "#ff0000",
  },
  {
    platform: "twitter",
    name: "Twitter / X",
    url: "https://x.com",
    icon: "𝕏",
    color: "#000000",
  },
  {
    platform: "linkedin",
    name: "LinkedIn",
    url: "https://linkedin.com",
    icon: "in",
    color: "#0a66c2",
  },
  {
    platform: "telegram",
    name: "Telegram",
    url: "https://t.me",
    icon: "✈",
    color: "#2aabee",
  },
  {
    platform: "instagram",
    name: "Instagram",
    url: "https://instagram.com",
    icon: "◎",
    color: "#e1306c",
  },
  {
    platform: "tiktok",
    name: "TikTok",
    url: "https://tiktok.com",
    icon: "♬",
    color: "#111111",
  },
];

const linksList = document.getElementById("links-list");
const socialLinkTemplate = document.getElementById("social-link-template");

const shareFor = (url, text = document.title) => ({
  facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
});

function bindProfile() {
  document.getElementById("profile-title").textContent = profileData.title;
  document.getElementById("profile-location").textContent = profileData.location;
  document.getElementById("profile-tagline").textContent = profileData.tagline;

  const logo = document.getElementById("profile-logo");
  logo.src = profileData.logo;
  logo.alt = `${profileData.title} logo`;
}

function openSharePopup(platform, url, text) {
  const links = shareFor(url, text);
  if (!links[platform]) return;
  window.open(links[platform], "_blank", "noopener,noreferrer");
}

async function copyToClipboard(value, button, successText = "Copied!") {
  try {
    await navigator.clipboard.writeText(value);
    const original = button.textContent;
    button.textContent = successText;
    setTimeout(() => {
      button.textContent = original;
    }, 1200);
  } catch {
    alert(`Copy failed. Please copy manually: ${value}`);
  }
}

function renderLinks() {
  linksList.innerHTML = "";

  socialLinks.forEach((item) => {
    const card = socialLinkTemplate.content.firstElementChild.cloneNode(true);
    const anchor = card.querySelector(".social-link-main");
    const iconWrap = card.querySelector(".icon-wrap");
    const name = card.querySelector(".social-name");

    card.dataset.platform = item.platform;
    anchor.href = item.url;
    anchor.ariaLabel = `Open ${item.name}`;
    name.textContent = item.name;

    iconWrap.textContent = item.icon;
    iconWrap.style.background = item.color;
    if (item.iconTextColor) {
      iconWrap.style.color = item.iconTextColor;
    }

    card.querySelectorAll(".mini-share[data-share]").forEach((shareBtn) => {
      shareBtn.addEventListener("click", () => {
        const platform = shareBtn.dataset.share;
        openSharePopup(platform, item.url, `${profileData.title} - ${item.name}`);
      });
    });

    card.querySelector(".copy-link").addEventListener("click", (event) => {
      copyToClipboard(item.url, event.currentTarget, "✓");
    });

    linksList.appendChild(card);
  });
}

function bindGlobalShareActions() {
  const pageUrl = window.location.href;
  document
    .getElementById("share-facebook")
    .addEventListener("click", () => openSharePopup("facebook", pageUrl, profileData.title));
  document
    .getElementById("share-telegram")
    .addEventListener("click", () => openSharePopup("telegram", pageUrl, profileData.title));
  document
    .getElementById("share-twitter")
    .addEventListener("click", () => openSharePopup("twitter", pageUrl, profileData.title));
  document
    .getElementById("share-linkedin")
    .addEventListener("click", () => openSharePopup("linkedin", pageUrl, profileData.title));

  document.getElementById("copy-page-link").addEventListener("click", (event) => {
    copyToClipboard(pageUrl, event.currentTarget);
  });
}

bindProfile();
renderLinks();
bindGlobalShareActions();
