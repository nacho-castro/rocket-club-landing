'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Do I need rocket experience to join?',
    answer:
      'Not at all! We welcome members of all skill levels. We provide comprehensive training and mentorship to help you learn everything you need to know about rocket engineering.',
  },
  {
    question: 'What time commitment is required?',
    answer:
      'Most members dedicate 10-20 hours per week during active project phases. We understand that members have different schedules, so we offer flexible roles to accommodate various commitments.',
  },
  {
    question: 'Do you offer scholarships or funding?',
    answer:
      'We have funding available for competition fees, materials, and travel expenses. Additionally, we work with the university to provide grant opportunities for research and development.',
  },
  {
    question: 'What engineering disciplines are involved?',
    answer:
      'Rocket engineering involves mechanical design, aerodynamics, avionics, propulsion systems, and materials science. Members can specialize in any of these areas based on their interests.',
  },
  {
    question: 'How often do we launch rockets?',
    answer:
      'We conduct field tests and competitions throughout the year, typically launching rockets 4-6 times per academic year. Training and development activities happen weekly.',
  },
  {
    question: 'Can I participate remotely?',
    answer:
      'While most of our work requires in-person presence at the lab and launch sites, some remote roles are available for design, simulation, and analysis work.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-background py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-foreground/70 text-balance">
            Have questions? We've got answers. If you can't find what you're looking for, feel free to reach out.
          </p>
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4">
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-lg px-4 data-[state=open]:bg-card/50"
              >
                <AccordionTrigger className="hover:no-underline hover:text-accent py-4">
                  <span className="text-left font-semibold text-foreground">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 pb-4 pt-0">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
