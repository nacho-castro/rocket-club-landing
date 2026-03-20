import { Card } from '@/components/ui/card';

const testimonials = [
  {
    quote:
      'Rocket Club transformed my engineering skills and career path. The hands-on experience is invaluable.',
    author: 'Maria Chen',
    role: 'Lead Avionics Engineer',
  },
  {
    quote:
      'Being part of this team taught me that anything is possible when you work together towards a common goal.',
    author: 'João Silva',
    role: 'Structures Lead',
  },
  {
    quote:
      'The mentorship and knowledge sharing in Rocket Club is incredible. I grew as an engineer and as a person.',
    author: 'Sofia Martinez',
    role: 'Propulsion Systems Engineer',
  },
  {
    quote:
      'Launching our rocket 10km into the air was one of the most thrilling moments of my life. Unforgettable.',
    author: 'Alex Petrov',
    role: 'Project Manager',
  },
];

export function Testimonials() {
  return (
    <section className="bg-card/30 py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            What Our Members Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-background border-border p-8 hover:border-accent/50 transition-colors animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-4">
                <div className="flex gap-1 text-accent mb-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-4 h-4 fill-current">
                      ★
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-foreground mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="font-semibold text-foreground">
                  {testimonial.author}
                </p>
                <p className="text-sm text-foreground/60">
                  {testimonial.role}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
