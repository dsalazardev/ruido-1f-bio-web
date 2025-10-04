"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";

interface HeaderProps {
  isPresentationMode: boolean;
}

export default function Header({ isPresentationMode }: HeaderProps) {
  const [activeLink, setActiveLink] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let lastScrollTop = 0;
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (scrollTop > lastScrollTop && scrollTop > 100) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

      const sections = NAV_LINKS.map(link => document.querySelector(link.href));
      let current = "#home";
      sections.forEach(section => {
        if (section && window.scrollY >= (section as HTMLElement).offsetTop - 100) {
          current = `#${section.id}`;
        }
      });
      setActiveLink(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isPresentationMode) {
    return null;
  }
  
  const mainLinks = NAV_LINKS.slice(0, 2);
  const dropdownLinks = NAV_LINKS.slice(2);

  return (
    <header
      className={cn(
        "bg-background/80 backdrop-blur-md border-b border-border p-4 fixed top-0 left-0 right-0 z-50 transition-transform duration-300",
        { "translate-y-[-110%]": isHidden && isScrolled }
      )}
    >
      <div className="container mx-auto flex justify-between items-center">
        <Link href="#home" className="text-lg font-bold text-foreground">
          Comunicación de Datos
        </Link>
        <nav className="hidden md:flex items-center space-x-2 text-muted-foreground">
          {mainLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn("px-4 py-2 rounded-md hover:text-primary transition-colors", {
                "nav-active": activeLink === link.href,
              })}
            >
              {link.label}
            </Link>
          ))}
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="px-4 py-2 flex items-center gap-1">
                Secciones <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-background">
              {dropdownLinks.map((link) => (
                 <DropdownMenuItem key={link.href} asChild>
                    <Link
                    href={link.href}
                    className={cn("w-full text-left", {
                      "nav-active": activeLink === link.href,
                    })}
                  >
                    {link.label}
                  </Link>
                 </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col space-y-4 mt-8">
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className={cn("text-lg hover:text-primary transition-colors", {
                        "nav-active": activeLink === link.href,
                      })}
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
