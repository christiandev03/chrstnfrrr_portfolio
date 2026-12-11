/** Shared geometric CF ledger mark used by the page header and splash. */
export function logoSvg(): string {
  return `<svg class="brand-logo" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CF">
    <path class="brand-logo-frame" d="M2.5 2.5h43v43h-43z" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path class="brand-logo-letters" d="M24 17a7.5 7.5 0 1 0 0 14M29 33V15h10M29 23h8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter"/>
    <path class="brand-logo-accent" d="M10 39h28" fill="none" stroke="var(--stamp)" stroke-width="1.5"/>
  </svg>`;
}
