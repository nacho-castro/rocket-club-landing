'use client';

import Image from 'next/image';
import { Card } from '@/components/ui/card';

const features = [
  {
    title: 'Design & Engineering',
    description: 'Cutting-edge rocket design using advanced simulations and aerospace principles.',
  },
  {
    title: 'Manufacturing',
    description: 'Precision fabrication in our state-of-the-art rocket laboratory.',
  },
  {
    title: 'Testing & Validation',
    description: 'Rigorous field tests ensuring safety and performance excellence.',
  },
  {
    title: 'Competition',
    description: 'Competing at national and international rocketry competitions.',
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="bg-card/30 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative h-96 rounded-lg overflow-hidden animate-in fade-in slide-in-from-left-8">
            <Image
              src="/rocketlab.png"
              alt="Rocket Laboratory"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                What We Do
              </h2>
              <p className="text-lg text-foreground/70 text-balance">
                We design, build, and launch rockets that push the boundaries of what's possible. From initial concept to competition, every rocket represents our commitment to excellence.
              </p>
            </div>

            <div className="grid gap-4">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  className="bg-background border-border p-4 hover:border-accent/50 transition-colors"
                >
                  <h3 className="font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-foreground/60">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
