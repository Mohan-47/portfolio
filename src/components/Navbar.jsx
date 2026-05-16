import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "QUESTS", href: "#quests" },
    { name: "SKILLS", href: "#skills" },
    { name: "LOG", href: "#log" },
    { name: "CONSOLE", href: "#console" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300">
      <div className="flex items-center justify-between px-6 md:px-24 py-4">
        {/* Brand / Node ID */}
        <div className="font-heading font-bold text-lg tracking-wider flex items-center gap-2">
          {/* <TerminalSquare className="w-5 h-5 text-text-primary hidden sm:block" /> */}
          <a href="#hero">
            <span className="text-primary">MS.</span>G
          </a>
          <span className="font-mono text-xs text-text-muted font-normal ml-2 hidden md:inline">
            // LVL 1
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-8 font-mono text-sm uppercase tracking-widest">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-text-muted hover:text-primary transition-colors duration-300 relative group py-2"
              >
                {link.name}
                {/* Underline hover effect */}
                <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden font-mono text-primary hover:text-primary-strong transition-colors p-2 -mr-2"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#050505] border-b border-border-strong overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4 font-mono text-sm uppercase tracking-widest">
          {navLinks.map((link) => (
            <li
              key={link.name}
              className="border-b border-border/50 last:border-0"
            >
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block py-4 text-text-muted hover:text-primary hover:bg-surface-elevated/30 transition-all duration-300"
              >
                <span className="text-primary/50 mr-2">{">"}</span> {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
