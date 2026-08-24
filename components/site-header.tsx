import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";

export function SiteHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-4 sm:px-6">
      <Link href="/" className="text-sm font-semibold tracking-tight text-foreground">
        VedAI<span className="text-muted-foreground">.</span>
      </Link>
      <Button variant="outline" size="sm" asChild>
        <a
          href="https://github.com/TilakRathoure/VedAI"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub className="size-3.5" />
          GitHub
        </a>
      </Button>
    </header>
  );
}
