'use client';

import Link from 'next/link';
import { CalendarDays, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ${isScrolled ? 'top-6 w-[98vw]' : 'top-0 w-[100vw]'}`}>
      <div className={`flex items-center justify-between border border-white/10 bg-black/40 px-6 py-3 backdrop-blur-xl shadow-lg transition-all duration-300 ${isScrolled ? 'rounded-full' : ''}`}>

        {/* Logo */}
        <div className="flex items-center gap-2 text-white font-semibold text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-full font-black bg-white/10">
            ▲
          </span>
          Mewto
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <Link href="#services" className="hover:text-white transition">
            Services
          </Link>
          <Link href="#projects" className="hover:text-white transition">
            Projects
          </Link>
          <Link href="#testimonials" className="hover:text-white transition">
            Testimonials
          </Link>
          <Link href="#contact" className="hover:text-white transition">
            Contact
          </Link>
        </div>

        {/* CTA */}
        <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20 transition">
          <CalendarDays size={16} />
          <span className='hidden md:block'>Book Meeting</span>
        </button>
      </div>
    </nav>
  );
}
