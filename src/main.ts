import "./styles.css";
import { content } from "./content";

function el<T extends Element = HTMLElement>(id: string, selector = `#${id}`): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Required element not found: ${selector}`);
  return element as T;
}

const escapeHTML = (value: string): string => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
})[character] ?? character);

    el<HTMLElement>("siteName").textContent = content.name;
    el<HTMLElement>("footerName").textContent = `© ${new Date().getFullYear()} ${content.name}`;
    el<HTMLElement>("identityRole", ".identity span").textContent = `Developer / ERP`;
    const nameParts = content.name.trim().split(/\s+/);
    el<HTMLElement>("heroName").innerHTML =
      `${escapeHTML(nameParts.shift() ?? "")}<span>${escapeHTML(nameParts.join(" "))}</span>`;
    el<HTMLElement>("valueStatement").textContent = content.valueStatement;

    el<HTMLElement>("proofPoints").innerHTML = content.proofPoints.map((point) => `
      <div class="proof">
        <span class="proof-number">${escapeHTML(point.number)}</span>
        <span class="proof-label">${escapeHTML(point.label)}</span>
      </div>
    `).join("");

    el<HTMLElement>("projects").innerHTML = content.projects.map((project, index) => `
      <article class="project">
        <div class="project-index">${String(index + 1).padStart(2, "0")}</div>
        <div>
          <h3 class="project-name">${escapeHTML(project.name)}</h3>
          <div class="project-copy">
            <p><strong>Problem</strong>${escapeHTML(project.problem)}</p>
            <p><strong>What I built</strong>${escapeHTML(project.role)}</p>
          </div>
        </div>
        <div class="project-meta">
          <strong>Stack</strong>
          <p class="stack">${escapeHTML(project.stack)}</p>
          <strong>Result</strong>
          <p class="result">${escapeHTML(project.result)}</p>
        </div>
      </article>
    `).join("");

    el<HTMLElement>("timeline").innerHTML = content.experience.map((role) => `
      <article class="role">
        <div class="role-date">${escapeHTML(role.date)}</div>
        <div class="role-title">${escapeHTML(role.title)}<br><span>${escapeHTML(role.company)}</span></div>
        <p>${escapeHTML(role.achievement)}</p>
      </article>
    `).join("");

    el<HTMLElement>("skillsGrid").innerHTML = content.skills.map((group) => `
      <article class="skill-group">
        <h3>${escapeHTML(group.title)}</h3>
        <ul>${group.items.map((item) => `<li><span>${escapeHTML(item)}</span></li>`).join("")}</ul>
      </article>
    `).join("");

    el<HTMLElement>("educationList").innerHTML = content.education.map((item) => `
      <article class="role">
        <div class="role-date">${escapeHTML(item.date)}</div>
        <div class="role-title">${escapeHTML(item.title)}<br><span>${escapeHTML(item.company)}</span></div>
        <p>${escapeHTML(item.achievement)}</p>
      </article>
    `).join("");

    const { email, linkedin, github, cv } = content.links;
    const emailLink = el<HTMLAnchorElement>("emailLink");
    emailLink.href = `mailto:${email}`;
    emailLink.textContent = email.includes("[") ? "Email Christian" : email;
    const linkedinLink = el<HTMLAnchorElement>("linkedinLink");
    const githubLink = el<HTMLAnchorElement>("githubLink");
    const cvHero = el<HTMLAnchorElement>("cvHero");
    const cvLink = el<HTMLAnchorElement>("cvLink");
    linkedinLink.href = linkedin;
    githubLink.href = github;
    cvHero.href = cv;
    cvLink.href = cv;
    emailLink.hidden = email.includes("[");
    linkedinLink.hidden = linkedin.includes("[");
    githubLink.hidden = github.includes("[");
    cvHero.hidden = cv.includes("[");
    cvLink.hidden = cv.includes("[");

    const revealObserver = "IntersectionObserver" in window
      ? new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 })
      : null;

    document.querySelectorAll<HTMLElement>(".reveal").forEach((element) => {
      if (revealObserver) revealObserver.observe(element);
      else element.classList.add("visible");
    });
