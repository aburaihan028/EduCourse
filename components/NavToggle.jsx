"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NavToggle = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* টগল বাটন */}
      <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-1 z-60">
        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* মেনু কন্টেইনার */}
      {isMenuOpen && (
        <div
          className={cn(
            "fixed inset-0 top-16 z-50 grid h-[calc(100vh-4rem)] grid-flow-row auto-rows-max overflow-auto p-6 pb-32 shadow-md animate-in slide-in-from-bottom-80 lg:hidden",
            isMenuOpen ? "pointer-events-auto" : "pointer-events-none",
          )}
          onClick={() => setIsMenuOpen(false)} // বাইরে ক্লিক করলে বন্ধ হবে
        >
          {children}
        </div>
      )}
    </>
  );
};

export default NavToggle;
