import { Card } from '@/components/ui/card';

const stats = [
  {
    number: '50+',
    label: 'Team Members',
    description: 'Passionate engineers and designers',
  },
  {
    number: '15+',
    label: 'Competitions Won',
    description: 'National and international victories',
  },
  {
    number: '8+',
    label: 'Years Strong',
    description: 'Building rockets since 2016',
  },
  {
    number: '10km+',
    label: 'Max Altitude',
    description: 'Our record rocket flight',
  },
];

export function Stats() {
  return (
    <section className="bg-background py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="bg-card border-border p-6 text-center hover:border-accent/50 transition-colors animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">
                {stat.number}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {stat.label}
              </h3>
              <p className="text-sm text-foreground/60">
                {stat.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
