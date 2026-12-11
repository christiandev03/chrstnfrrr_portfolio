import "./styles.css";
import { content } from "./content";
import { initHeroIllustration } from "./hero-illustration";

function el<T extends Element = HTMLElement>(id: string, selector = `#${id}`): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Required element not found: ${selector}`);
  return element;
}

const escapeHTML = (value: string): string => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
})[character] ?? character);

el<HTMLElement>("siteName").textContent = content.name;
initHeroIllustration(el<HTMLElement>("heroIllustration"));
el<HTMLElement>("footerName").textContent = `© ${new Date().getFullYear()} ${content.name}`;
el<HTMLElement>("valueStatement").textContent = content.shortValueStatement ?? content.valueStatement;
el<HTMLElement>("heroRole").textContent = content.role;
const currentCompany = content.experience.find((item) => !item.company.includes("["))?.company;
el<HTMLElement>("heroCompany").textContent = currentCompany ?? "[Company name]";

const nameParts = content.name.trim().split(/\s+/);
const firstName = nameParts.shift() ?? "";
el<HTMLElement>("heroName").innerHTML = `${escapeHTML(firstName)}<span>${escapeHTML(nameParts.join(" "))}</span>`;

el<HTMLElement>("projects").innerHTML = content.projects.map((project) => `
  <details class="ledger-entry">
    <summary class="ledger-summary">
      <span class="entry-module">${escapeHTML(project.name)}</span>
      <span class="entry-scope">${escapeHTML(project.role)}</span>
      <span class="entry-stack">${escapeHTML(project.stack)}</span>
      <span class="entry-toggle" aria-hidden="true"></span>
    </summary>
    <div class="entry-body">
      <div class="entry-detail"><h3>Problem</h3><p>${escapeHTML(project.problem)}</p></div>
      <div class="entry-detail"><h3>What I built</h3><p>${escapeHTML(project.role)}</p></div>
      <div class="entry-detail entry-result"><h3>Result</h3><p>${escapeHTML(project.result)}</p></div>
    </div>
  </details>
`).join("");

el<HTMLElement>("timeline").innerHTML = content.experience.map((role) => `
  <article class="timeline-entry">
    <time class="timeline-date">${escapeHTML(role.date)}</time>
    <div class="timeline-copy">
      <h3>${escapeHTML(role.title)}</h3>
      <p class="timeline-company">${escapeHTML(role.company)}</p>
      <p>${escapeHTML(role.achievement)}</p>
    </div>
  </article>
`).join("");

el<HTMLElement>("skillsGrid").innerHTML = content.skills.map((group) => `
  <article class="skill-group">
    <h3>${escapeHTML(group.title)}</h3>
    <ul>${group.items.map((item) => `<li><span>${escapeHTML(item.name)}</span>${item.context ? `<span class="skill-context">${escapeHTML(item.context)}</span>` : ""}</li>`).join("")}</ul>
  </article>
`).join("");

el<HTMLElement>("educationList").innerHTML = content.education.map((item) => `
  <article class="timeline-entry education-entry">
    <time class="timeline-date">${escapeHTML(item.date)}</time>
    <div class="timeline-copy">
      <h3>${escapeHTML(item.title)}</h3>
      <p class="timeline-company">${escapeHTML(item.company)}</p>
      <p>${escapeHTML(item.achievement)}</p>
    </div>
  </article>
`).join("");

const { email, linkedin, github, cv } = content.links;
const emailLink = el<HTMLAnchorElement>("emailLink");
const linkedinLink = el<HTMLAnchorElement>("linkedinLink");
const githubLink = el<HTMLAnchorElement>("githubLink");
const cvHero = el<HTMLAnchorElement>("cvHero");
const cvLink = el<HTMLAnchorElement>("cvLink");
const cvHeroPlaceholder = el<HTMLSpanElement>("cvHeroPlaceholder");

emailLink.href = `mailto:${email}`;
emailLink.hidden = email.includes("[");
emailLink.querySelector("strong")!.textContent = email.includes("[") ? "Email Christian" : email;
const emailPlaceholder = el<HTMLSpanElement>("emailPlaceholder");
emailPlaceholder.querySelector("strong")!.textContent = email;
emailPlaceholder.hidden = !email.includes("[");
linkedinLink.href = linkedin;
linkedinLink.hidden = linkedin.includes("[");
const linkedinPlaceholder = el<HTMLSpanElement>("linkedinPlaceholder");
linkedinPlaceholder.querySelector("strong")!.textContent = linkedin;
linkedinPlaceholder.hidden = !linkedin.includes("[");
githubLink.href = github;
githubLink.hidden = github.includes("[");
const githubPlaceholder = el<HTMLSpanElement>("githubPlaceholder");
githubPlaceholder.querySelector("strong")!.textContent = github;
githubPlaceholder.hidden = !github.includes("[");
cvHero.href = cv;
cvHero.hidden = cv.includes("[");
cvHeroPlaceholder.textContent = cv;
cvHeroPlaceholder.hidden = !cv.includes("[");
cvLink.href = cv;
cvLink.hidden = cv.includes("[");
const cvPlaceholder = el<HTMLSpanElement>("cvPlaceholder");
cvPlaceholder.querySelector("strong")!.textContent = cv;
cvPlaceholder.hidden = !cv.includes("[");

const clock = el<HTMLTimeElement>("localClock");
const updateClock = (): void => {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = `PGT · ${new Intl.DateTimeFormat("en-PG", {
    timeZone: "Pacific/Port_Moresby",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now)}`;
};
updateClock();
window.setInterval(updateClock, 30_000);

const stamp = el<HTMLButtonElement>("postedStamp");
const replayStamp = (): void => {
  stamp.classList.remove("is-stamping");
  void stamp.offsetWidth;
  stamp.classList.add("is-stamping");
};
stamp.addEventListener("click", replayStamp);
replayStamp();
