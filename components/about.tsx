'use client';

import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="bg-background py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-in fade-in slide-in-from-left-8 order-2 md:order-1">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                Our Story
              </h2>
              <p className="text-lg text-foreground/70 mb-4 text-balance">
                Founded in 2016, Rocket Club began as a small group of aerospace enthusiasts with a shared passion. Today, we've grown into a premier team competing at the highest levels of competitive rocketry.
              </p>
              <p className="text-lg text-foreground/70 text-balance">
                We've expanded across South America, bringing rocket engineering education and competition to new communities. Our mission is to inspire the next generation of aerospace engineers.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="text-accent font-bold text-2xl mb-1">2016</div>
                <p className="text-sm text-foreground/60">Founded</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="text-accent font-bold text-2xl mb-1">5</div>
                <p className="text-sm text-foreground/60">Countries</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-96 rounded-lg overflow-hidden animate-in fade-in slide-in-from-right-8 order-1 md:order-2">
            <Image
              src="/contest.png"
              alt="Team at Competition"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
