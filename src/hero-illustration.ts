import heroArtwork from "./assets/hero.png";
import { splashFinished } from "./splash";

export function initHeroIllustration(container: HTMLElement): void {
  const image = document.createElement("img");
  image.className = "hero-artwork";
  image.src = heroArtwork;
  image.alt = "";
  image.setAttribute("aria-hidden", "true");
  container.replaceChildren(image);

  const showImmediately = (): void => {
    image.style.opacity = "1";
    image.style.clipPath = "inset(0)";
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showImmediately();
    return;
  }

  image.style.clipPath = "inset(0 100% 0 0)";
  void splashFinished.then(() => {
    if (!image.isConnected) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof image.animate !== "function") {
      showImmediately();
      return;
    }

    image.animate(
      [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
      {
        duration: 2_200,
        easing: "linear",
        fill: "forwards",
      },
    );
  });
}
