"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import NAVIGATION_ITEMS from "@/content/navigation";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// --------- COMPONENT LAYOUT ---------
export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // A section stays marked on its inner pages, e.g. Blog on /blog/some-post.
  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky z-50 mb-8 top-0 backdrop-blur-md bg-zinc-50/75 dark:bg-zinc-900/75">
      <div className="px-4 md:px-6">
        <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between border-b border-border">
          <Link href="/" className="font-logo font-bold hover:text-highlight">
            Arman Radmanesh
          </Link>
          <div className="flex items-center gap-1">
            <nav aria-label="Main" className="hidden md:block">
              <ul className="flex">
                {NAVIGATION_ITEMS.map(({ name, href }) => (
                  <li key={name}>
                    <Link
                      href={href}
                      aria-current={isCurrent(href) ? "page" : undefined}
                      className={cn(
                        "block px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                        isCurrent(href) &&
                          "text-foreground underline decoration-highlight decoration-2 underline-offset-8"
                      )}
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ThemeToggle />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="md:hidden"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="bottom"
                aria-describedby={undefined}
                className="h-fit rounded-t-3xl pb-8 bg-zinc-100 dark:bg-zinc-900 md:hidden"
              >
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <nav aria-label="Main" className="mt-6">
                  <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {NAVIGATION_ITEMS.map(({ name, href }) => (
                      <li key={name}>
                        <Link
                          href={href}
                          onClick={() => setOpen(false)}
                          aria-current={isCurrent(href) ? "page" : undefined}
                          className={cn(
                            "block py-3 text-lg hover:text-highlight",
                            isCurrent(href) && "font-semibold text-highlight"
                          )}
                        >
                          {name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
