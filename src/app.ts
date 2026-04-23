export interface AppConfig {
  productName: string;
}

export function createGreeting(config: AppConfig): string {
  return `Ready to ship ${config.productName}.`;
}

export function renderApp(root: HTMLElement, config: AppConfig): void {
  root.innerHTML = `
    <main class="shell">
      <p class="eyebrow">MVP Technical Baseline</p>
      <h1>${createGreeting(config)}</h1>
      <p class="copy">
        Scaffold, CI, and preview deployment are wired so product experiments can ship quickly.
      </p>
      <ul class="checklist">
        <li>One-command local bootstrap</li>
        <li>PR validation checks</li>
        <li>Preview URL per change</li>
      </ul>
    </main>
  `;
}
