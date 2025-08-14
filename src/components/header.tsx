import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="flex h-16 items-center border-b border-border px-4">
      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </header>
  );
}
