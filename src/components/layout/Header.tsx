"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/common/lib/utils";
import { Button } from "@/components/ui/button";
import { useMounted } from "@/hooks/use-mounted";
import type { NavItem } from "@/types";

const navItems: NavItem[] = [
  { title: "About Me", href: "/about-me" },
  { title: "Experience", href: "/experience" },
];

export function Header() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  return (
    <header className="flex h-14 justify-between gap-6 border-b border-border px-4">
      <Link href="/dashboard" className="font-semibold">
        My Portfolio
      </Link>
      <div className="flex h-full items-center gap-1">
        <nav className="flex h-full flex-1 items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex h-full items-center border-b-4 px-3 text-sm",
                  isActive ? "border-black font-medium dark:border-sky-300" : "border-transparent",
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Toggle theme"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          {mounted && resolvedTheme === "dark" ? <Sun /> : <Moon />}
        </Button>
      </div>
    </header>
  );
}
