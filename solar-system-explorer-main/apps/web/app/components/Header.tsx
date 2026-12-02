import Logo from "./Logo";
import RefreshButton from "./RefreshButton";

export default function Header() {
  return (
    <header className="bg-slate-900 h-16 lg:h-18 shrink-0 flex justify-between px-2 sm:px-4 lg:px-8 items-center">
      <div className="flex gap-4 items-center">
        <Logo size="lg" />
        <div className="hidden lg:block w-px self-stretch bg-slate-400"></div>
        <p className="hidden lg:block text-slate-400">
          Explore planetary positions in an interactive view
        </p>
      </div>
      <RefreshButton />
    </header>
  );
}
