export type Theme = "light" | "dark" | "blue";

export function isTheme(value: string | null | undefined): value is Theme {
  return value === "light" || value === "dark" || value === "blue";
}

const COLOR = { light: "#f4f1eb", dark: "#07090e", blue: "#050a14" } as const;

export function applyTheme(next: Theme) {
  document.documentElement.dataset.theme = next;
  localStorage.setItem("consolecheat-theme", next);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", COLOR[next]);
}
