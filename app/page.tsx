import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { Stats } from '@/components/stats';
import { WhatWeDo } from '@/components/what-we-do';
import { About } from '@/components/about';
import { HowToJoin } from '@/components/how-to-join';
import { FAQ } from '@/components/faq';
import { Testimonials } from '@/components/testimonials';
import { Contact } from '@/components/contact';
import { Footer } from '@/components/footer';

export const metadata = {
  title: 'Rocket Club - Engineering Excellence in Aerospace',
  description: 'Join Rocket Club and be part of a leading team designing and launching competition rockets. Learn aerospace engineering through hands-on experience.',
  keywords: 'rocket club, aerospace, engineering, competition, rockets',
};

export default function Home() {
  return (
    <main className="bg-background">
      <Navbar />
      <Hero />
      <Stats />
      <WhatWeDo />
      <About />
      <HowToJoin />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
