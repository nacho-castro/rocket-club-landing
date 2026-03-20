'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-background pt-20 overflow-hidden">
      {/* Gradient background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
      </div>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center z-10">
        {/* Left Content */}
        <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-1000">
          <div className="inline-block">
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Welcome to</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
            Rocket Club
          </h1>
          <p className="text-lg text-foreground/70 leading-relaxed max-w-lg text-balance">
            Engineering excellence through rocket design and competition. Join our team as we push the boundaries of aerospace innovation and launch the future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Button
              onClick={() => scrollToSection('join')}
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              Get Started
            </Button>
            <Button
              onClick={() => scrollToSection('what-we-do')}
              size="lg"
              variant="outline"
              className="border-foreground/20 text-foreground hover:bg-foreground/5"
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative h-96 md:h-full min-h-[400px] animate-in fade-in slide-in-from-right-8 duration-1000">
          <Image
            src="/rocket.png"
            alt="Rocket Launch"
            fill
            className="object-cover rounded-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
}
