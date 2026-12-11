import { logoSvg } from "./logo";

let resolveSplashFinished: () => void = () => undefined;
export const splashFinished = new Promise<void>((resolve) => {
  resolveSplashFinished = resolve;
});

function required<T extends Element>(root: ParentNode, selector: string): T {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`Required splash element not found: ${selector}`);
  return element;
}

function showHeaderLogo(slot: HTMLElement): void {
  slot.classList.add("is-visible");
}

function skipSplash(): boolean {
  if (window.location.hash) return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

async function drawPath(path: SVGPathElement, delay: number, duration: number): Promise<void> {
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;
  const animation = path.animate(
    [{ strokeDashoffset: `${length}` }, { strokeDashoffset: "0" }],
    { delay, duration, easing: "ease-out", fill: "forwards" },
  );
  await animation.finished;
}

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
}

async function playSplash(slot: HTMLElement): Promise<void> {
  let overlay: HTMLDivElement | undefined;
  const oldBodyOverflow = document.body.style.overflow;
  const oldHtmlOverflow = document.documentElement.style.overflow;
  try {
    overlay = document.createElement("div");
    overlay.className = "splash-overlay";
    overlay.id = "portfolioSplash";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `<div class="splash-logo">${logoSvg()}</div>`;
    document.body.append(overlay);
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const frame = required<SVGPathElement>(overlay, ".brand-logo-frame");
    const letters = required<SVGPathElement>(overlay, ".brand-logo-letters");
    const accent = required<SVGPathElement>(overlay, ".brand-logo-accent");
    await Promise.all([
      drawPath(frame, 0, 450),
      drawPath(letters, 300, 480),
      drawPath(accent, 700, 250),
    ]);
    await delay(250);

    const logo = required<HTMLElement>(overlay, ".splash-logo");
    const source = logo.getBoundingClientRect();
    const target = slot.getBoundingClientRect();
    const scale = target.height / source.height;
    const x = target.left - source.left;
    const y = target.top - source.top;
    logo.style.transformOrigin = "top left";
    const travel = logo.animate(
      [
        { transform: "translate(0px, 0px) scale(1)" },
        { transform: `translate(${x}px, ${y}px) scale(${scale})` },
      ],
      { duration: 500, easing: "ease-in-out", fill: "forwards" },
    );
    const fade = overlay.animate(
      [{ backgroundColor: "var(--paper)" }, { backgroundColor: "rgba(232, 236, 227, 0)" }],
      { duration: 500, easing: "ease-in", fill: "forwards" },
    );
    await Promise.all([travel.finished, fade.finished]);
    showHeaderLogo(slot);
    overlay.remove();
  } catch {
    overlay?.remove();
    showHeaderLogo(slot);
  } finally {
    document.body.style.overflow = oldBodyOverflow;
    document.documentElement.style.overflow = oldHtmlOverflow;
  }
}

const headerSlot = document.querySelector<HTMLElement>("#headerLogoSlot");
if (headerSlot) {
  headerSlot.innerHTML = logoSvg();
  if (skipSplash()) {
    showHeaderLogo(headerSlot);
    resolveSplashFinished();
  } else void playSplash(headerSlot).finally(resolveSplashFinished);
} else resolveSplashFinished();
