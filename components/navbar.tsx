'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur border-b border-border z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
          <Image src="/logo.png" alt="Rocket Club" width={32} height={32} className="w-8 h-8" />
          <span className="text-lg font-bold text-foreground hidden sm:inline">Rocket Club</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          <button
            onClick={() => scrollToSection('what-we-do')}
            className="text-foreground/80 hover:text-foreground transition-colors"
          >
            What We Do
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-foreground/80 hover:text-foreground transition-colors"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('join')}
            className="text-foreground/80 hover:text-foreground transition-colors"
          >
            How to Join
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="text-foreground/80 hover:text-foreground transition-colors"
          >
            FAQ
          </button>
        </div>

        {/* CTA Button */}
        <Button
          onClick={() => scrollToSection('contact')}
          className="hidden sm:inline-flex bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          Join Us
        </Button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col gap-4 p-4">
            <button
              onClick={() => scrollToSection('what-we-do')}
              className="text-foreground/80 hover:text-foreground text-left py-2"
            >
              What We Do
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-foreground/80 hover:text-foreground text-left py-2"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('join')}
              className="text-foreground/80 hover:text-foreground text-left py-2"
            >
              How to Join
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-foreground/80 hover:text-foreground text-left py-2"
            >
              FAQ
            </button>
            <Button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground mt-2"
            >
              Join Us
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
