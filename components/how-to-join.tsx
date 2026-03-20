import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Attend an Info Session',
    description: 'Join us for an introduction to Rocket Club. Learn about our projects, team, and opportunities.',
  },
  {
    number: '02',
    title: 'Complete Onboarding',
    description: 'Get trained in safety protocols and our engineering standards before joining the team.',
  },
  {
    number: '03',
    title: 'Choose Your Role',
    description: 'Select from various positions: design, manufacturing, testing, avionics, or management.',
  },
  {
    number: '04',
    title: 'Launch Your Career',
    description: 'Start contributing to cutting-edge rocket projects and compete at major competitions.',
  },
];

export function HowToJoin() {
  return (
    <section id="join" className="bg-card/30 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            How to Join
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
            Four simple steps to become part of Rocket Club and launch your aerospace engineering journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="bg-background border-border p-8 hover:border-accent/50 transition-colors animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="text-5xl font-bold text-accent/30 flex-shrink-0">
                  {step.number}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-foreground/60 mb-4">
                    {step.description}
                  </p>
                  {index < steps.length - 1 && (
                    <ArrowRight className="hidden md:block w-5 h-5 text-accent/50 absolute -right-12" />
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
