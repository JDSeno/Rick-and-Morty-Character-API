import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="flex items-center space-x-3 group transition-all duration-300">
          <div className="relative w-10 h-10 rounded-full overflow-hidden bg-rick-green/10 group-hover:bg-rick-green/20 transition-colors duration-300 flex items-center justify-center">
            <Image
              src="/Logo.png"
              alt="Rick and Morty Logo"
              width={32}
              height={32}
              className="object-contain group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <span className="font-bold sm:inline-block font-headline text-lg tracking-wide group-hover:text-forest-green transition-colors duration-300">
            Rick and Morty Character Page
          </span>
        </Link>
      </div>
    </header>
  );
}
