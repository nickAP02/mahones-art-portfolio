import Link from "next/link";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#2c241d]/15 bg-[#faf8f5]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="inline-block h-3 w-3 rounded-full bg-[#B8621B] transition-transform group-hover:scale-125" />
          <span className="font-serif text-xl font-semibold tracking-tight">
            Mahones Art
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-[#B8621B]">
            Galerie
          </Link>
          <Link href="/index" className="transition-colors hover:text-[#EE6C8A]">
            Plan de l&apos;exposition
          </Link>
        </nav>
      </div>
    </header>
  );
}