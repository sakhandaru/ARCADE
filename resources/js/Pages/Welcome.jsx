import React, { Suspense } from 'react';
import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import Hero from '@/Components/Hero';
import Problem from '@/Components/Sections/Problem';
import Positioning from '@/Components/Sections/Positioning';
import GrowthCompass from '@/Components/Sections/GrowthCompass';
import Services from '@/Components/Sections/Services';
import Gallery from '@/Components/Sections/Gallery';
import HowWeWork from '@/Components/Sections/HowWeWork';
import Testimonials from '@/Components/Sections/Testimonials';
import FAQ from '@/Components/Sections/FAQ';
import CTA from '@/Components/Sections/CTA';
import GradualBlur from '@/Components/GradualBlur';

export default function Welcome() {
  return (
    <MainLayout>
      <Head title="Arcipta Company OS" />
      
      <main className="relative min-h-screen w-full flex flex-col overflow-x-hidden pt-20">
        <GradualBlur preset="header" />
        
        <Hero />
        <Problem />
        <Positioning />
        <GrowthCompass />
        <div id="services"><Services /></div>
        <Gallery />
        <HowWeWork />
        <Testimonials />
        <FAQ />
        <CTA />
        
        <GradualBlur preset="footer" />
      </main>
    </MainLayout>
  );
}
