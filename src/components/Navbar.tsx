"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, HelpCircle, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#e8ebf0]">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 mr-2">
          {/* Polymarket-style square logo */}
          <div className="w-8 h-8 rounded-md bg-[#1652f0] flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth="2.5">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
          </div>
          <span className="font-bold text-[#1c202b] text-[17px] tracking-tight hidden sm:block">
            PolyGavriShayke
          </span>
        </Link>

        {/* Search — center, takes most space */}
        <div className="flex-1 max-w-xl relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
          <input
            type="text"
            placeholder="Search PolyGavriShayke..."
            className="w-full bg-[#f5f7fa] border border-[#e8ebf0] rounded-full pl-10 pr-4 py-2 text-sm text-[#1c202b] placeholder-[#9ca3af] focus:outline-none focus:border-[#1652f0] focus:bg-white transition-colors"
          />
          <kbd className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#9ca3af] hidden sm:block">/</kbd>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 ml-auto shrink-0">
          <a
            href="#"
            className="hidden md:flex items-center gap-1.5 text-sm text-[#1652f0] hover:underline font-medium"
          >
            <HelpCircle className="w-4 h-4" />
            How it works
          </a>
          <button className="hidden sm:block px-4 py-1.5 text-sm font-medium text-[#1c202b] hover:bg-[#f5f7fa] rounded-full border border-[#e8ebf0] transition-colors">
            Log In
          </button>
          <button className="hidden sm:block px-4 py-1.5 text-sm font-bold text-white bg-[#1652f0] hover:bg-[#1245d6] rounded-full transition-colors">
            Sign Up
          </button>
          <button
            className="sm:hidden p-2 text-[#5e6673]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden border-t border-[#e8ebf0] bg-white px-4 py-3 flex flex-col gap-2">
          <button className="w-full px-4 py-2 text-sm font-medium text-[#1c202b] border border-[#e8ebf0] rounded-full">
            Log In
          </button>
          <button className="w-full px-4 py-2 text-sm font-bold text-white bg-[#1652f0] rounded-full">
            Sign Up
          </button>
        </div>
      )}
    </nav>
  );
}
