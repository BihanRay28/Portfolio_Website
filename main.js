// Update this username to point the live repository section at another GitHub profile.
const GITHUB_USERNAME = "BihanRay28";
const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos`;

const repoGrid = document.querySelector("#repo-grid");
const repoStatus = document.querySelector("#repo-status");
const refreshReposButton = document.querySelector("#refresh-repos");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#nav-links");
const contactForm = document.querySelector("#contact-form");
const year = document.querySelector("#year");
const soulCursor = document.createElement("div");
const soulTargetSelector = [
  ".profile-frame",
  ".hero-stats div",
  ".hero-console article",
  ".signal-card",
  ".education-card",
  ".timeline-card",
  ".responsibility-list li",
  ".project-card",
  ".repo-panel",
  ".repo-card",
  ".skills-grid article",
  ".certifications",
  ".linkedin-card",
  ".contact-form",
  ".btn",
  ".social-links a",
  ".nav-links a",
].join(",");

year.textContent = new Date().getFullYear();
soulCursor.className = "soul-cursor";
soulCursor.setAttribute("aria-hidden", "true");
document.body.append(soulCursor);

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("nav-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName !== "A") {
    return;
  }

  navToggle.setAttribute("aria-expanded", "false");
  navLinks.classList.remove("is-open");
  document.body.classList.remove("nav-open");
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const message = formData.get("message").trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

  window.location.href = `mailto:bihan.leo.ray@gmail.com?subject=${subject}&body=${body}`;
});

refreshReposButton.addEventListener("click", () => {
  loadRepos();
});

function moveSoulCursor(target) {
  if (!target) {
    return;
  }

  const activeTarget = target.closest(soulTargetSelector);
  if (!activeTarget) {
    return;
  }

  document.querySelector(".soul-selected")?.classList.remove("soul-selected");
  activeTarget.classList.add("soul-selected");

  const rect = activeTarget.getBoundingClientRect();
  const cursorSize = soulCursor.getBoundingClientRect().width || 24;
  const left = Math.max(cursorSize / 2 + 6, rect.left - 18);
  const top = rect.top + rect.height / 2;

  soulCursor.style.left = `${left}px`;
  soulCursor.style.top = `${top}px`;
  soulCursor.style.opacity = "1";
}

document.addEventListener("pointerover", (event) => {
  moveSoulCursor(event.target);
});

document.addEventListener("mouseover", (event) => {
  moveSoulCursor(event.target);
});

document.addEventListener("focusin", (event) => {
  moveSoulCursor(event.target);
});

window.addEventListener("scroll", () => {
  const selected = document.querySelector(".soul-selected");
  if (selected) {
    moveSoulCursor(selected);
  }
}, { passive: true });

window.addEventListener("resize", () => {
  const selected = document.querySelector(".soul-selected");
  if (selected) {
    moveSoulCursor(selected);
  }
});

requestAnimationFrame(() => {
  moveSoulCursor(document.querySelector(".profile-frame"));
});

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

function getNextPageUrl(linkHeader) {
  if (!linkHeader) {
    return null;
  }

  const nextLink = linkHeader.split(",").find((link) => link.includes('rel="next"'));
  const match = nextLink?.match(/<([^>]+)>/);
  return match ? match[1] : null;
}

function createRepoCard(repo) {
  const article = document.createElement("article");
  article.className = "repo-card";

  const description = repo.description || "No repository description provided yet.";
  const language = repo.language || "Language not listed";
  const updated = repo.updated_at ? formatDate(repo.updated_at) : "Recently updated";

  const content = document.createElement("div");
  const title = document.createElement("h3");
  const summary = document.createElement("p");
  title.textContent = repo.name;
  summary.textContent = description;
  content.append(title, summary);

  const footer = document.createElement("div");
  const meta = document.createElement("div");
  const languageTag = document.createElement("span");
  const starsTag = document.createElement("span");
  const updatedTag = document.createElement("span");
  const link = document.createElement("a");

  meta.className = "repo-meta";
  languageTag.textContent = language;
  starsTag.textContent = `${repo.stargazers_count} stars`;
  updatedTag.textContent = `Updated ${updated}`;
  meta.append(languageTag, starsTag, updatedTag);

  link.className = "repo-link";
  link.href = repo.html_url;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.textContent = "Open repository";

  footer.append(meta, link);
  article.append(content, footer);

  return article;
}

function renderRepos(repos) {
  repoGrid.replaceChildren();

  repos
    .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
    .forEach((repo) => repoGrid.append(createRepoCard(repo)));

  repoStatus.textContent = `Showing ${repos.length} public repositories from GitHub.`;
}

async function fetchAllRepos() {
  const repos = [];
  let nextUrl = `${GITHUB_API_URL}?per_page=100&sort=updated`;

  // GitHub paginates large result sets; follow the Link header until there is no next page.
  while (nextUrl) {
    const response = await fetch(nextUrl, {
      headers: {
        Accept: "application/vnd.github+json",
      },
    });

    if (!response.ok) {
      throw new Error(`GitHub request failed with status ${response.status}`);
    }

    const page = await response.json();
    repos.push(...page);
    nextUrl = getNextPageUrl(response.headers.get("Link"));
  }

  return repos;
}

async function loadRepos() {
  repoStatus.textContent = "Loading repositories from GitHub...";
  refreshReposButton.disabled = true;
  refreshReposButton.textContent = "Loading";

  try {
    const repos = await fetchAllRepos();
    renderRepos(repos);
  } catch (error) {
    repoGrid.replaceChildren();
    repoStatus.textContent =
      "Unable to load GitHub repositories right now. Please use the GitHub profile link above.";
    console.error(error);
  } finally {
    refreshReposButton.disabled = false;
    refreshReposButton.textContent = "Refresh";
  }
}

loadRepos();
