'use client';
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Link from 'next/link';
import { Phone, Home, Building2, Video, ArrowRight, Siren, ShieldCheck } from 'lucide-react';
import OfflineBanner from '@/components/OfflineBanner.jsx';
import EmergencyFloatingButton from '@/components/EmergencyFloatingButton.jsx';
import CookieConsent from '@/components/CookieConsent.jsx';

const services = [
  {
    icon: Siren,
    category: 'Response',
    title: 'Emergency medical response',
    description: 'Rapid ambulance dispatch with trained paramedics for critical medical emergencies across the Eastern Region and nationwide.',
  },
  {
    icon: Home,
    category: 'Care',
    title: 'Home emergency care',
    description: 'Professional medical care delivered to your home for urgent but non-critical conditions, reducing hospital visits.',
  },
  {
    icon: Video,
    category: 'Care',
    title: 'Available doctor',
    description: 'Connect instantly with an available doctor for remote medical consultation and urgent health advice.',
  },
  {
    icon: Building2,
    category: 'Coverage',
    title: 'Corporate and school coverage',
    description: 'Dedicated emergency medical services for businesses, schools, and organisations with on-site response capabilities.',
  },
];

const steps = [
  {
    n: '01',
    title: 'Request help',
    body: 'Submit your emergency details online or call the emergency line. Your location is captured automatically.',
  },
  {
    n: '02',
    title: 'We dispatch',
    body: 'The nearest ambulance, responder, or doctor is assigned to your case based on your location and symptoms.',
  },
  {
    n: '03',
    title: 'Care begins',
    body: 'Responders arrive on site, treatment starts, and your care continues through transport to a facility.',
  },
];

const filters = ['All', 'Response', 'Care', 'Coverage'];

const HomePage = () => {
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? services : services.filter((s) => s.category === filter);

  return (
    <>
      <Helmet>
        <title>Emergencycare360 - Emergency Response Services</title>
        <meta name="description" content="Professional emergency medical services across the Eastern Region and nationwide. 24/7 ambulance dispatch, home care, disaster response, and corporate coverage. Call +234 801 234 5678 for immediate help." />
      </Helmet>

      <OfflineBanner />

      <main className="bg-white text-[#111312]">
        {/* Hero */}
        <section className="border-b border-[#E2E9E4]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#0F5132] mb-6">
              Emergency medical services
            </p>
            <h1 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight max-w-3xl mb-6">
              Rapid emergency response at your fingertips.
            </h1>
            <p className="text-base md:text-lg text-[#3C433F] max-w-2xl leading-relaxed mb-8">
              Emergencycare360 connects you to nearby ambulances, responders, and doctors in real time during critical situations.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Link
                href="/emergency"
                className="inline-flex h-12 items-center justify-center gap-2 bg-[#0F5132] px-7 text-[15px] font-semibold text-white hover:bg-[#0A3B24] transition-colors"
              >
                Request emergency help
              </Link>
              <Link
                href="/hospitals"
                className="inline-flex h-12 items-center justify-center gap-2 border border-[#0F5132] px-7 text-[15px] font-semibold text-[#0F5132] hover:bg-[#DCF2E6] transition-colors"
              >
                Find nearest facility
              </Link>
            </div>

            <p className="text-[13px] text-[#3C433F] border-l-2 border-[#0F5132] pl-3 mb-10">
              Our emergency line is open 24 hours a day, 7 days a week. Call{' '}
              <a href="tel:+2348012345678" className="font-semibold text-[#0F5132] underline underline-offset-2">
                +234 801 234 5678
              </a>{' '}
              for immediate assistance.
            </p>

            <dl className="flex flex-wrap gap-x-12 gap-y-6 border-t border-[#E2E9E4] pt-6">
              <div>
                <dt className="text-2xl font-semibold tracking-tight">24/7</dt>
                <dd className="text-[13px] text-[#3C433F] mt-1">Dispatch availability</dd>
              </div>
              <div>
                <dt className="text-2xl font-semibold tracking-tight">Nationwide</dt>
                <dd className="text-[13px] text-[#3C433F] mt-1">Ambulance coverage</dd>
              </div>
              <div>
                <dt className="text-2xl font-semibold tracking-tight">4 services</dt>
                <dd className="text-[13px] text-[#3C433F] mt-1">Response, care, coverage</dd>
              </div>
            </dl>
            </div>
            <div className="relative">
              <img
                src="/api/hero-image"
                alt="Emergency medical team responding to a call"
                className="w-full aspect-square object-cover rounded-2xl"
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-5xl mb-3">Emergency services</h2>
            <p className="text-[#3C433F] max-w-2xl mb-8">
              Filter by category or open a service to see how we can help.
            </p>

            <div className="flex flex-wrap gap-2 mb-10">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`h-10 px-5 text-sm font-semibold border transition-colors ${
                    filter === f
                      ? 'bg-[#0F5132] border-[#0F5132] text-white'
                      : 'bg-white border-[#E2E9E4] text-[#111312] hover:border-[#0F5132] hover:text-[#0F5132]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border border-[#E2E9E4]">
              {visible.map((service) => (
                <div key={service.title} className="p-7 md:p-8 border-b md:border-b-0 border-[#E2E9E4] md:[&:nth-child(odd)]:border-r">
                  <div className="flex items-center justify-between mb-5">
                    <service.icon className="w-5 h-5 text-[#0F5132]" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3C433F] bg-[#F5F8F6] px-2.5 py-1">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-[#3C433F] leading-relaxed mb-5">{service.description}</p>
                  <Link href="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5132] hover:underline underline-offset-4">
                    Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/services" className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#0F5132] hover:underline underline-offset-4">
                View all services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 md:py-24 bg-[#FAFDFB] border-y border-[#E2E9E4]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-5xl mb-3">How it works</h2>
            <p className="text-[#3C433F] max-w-2xl mb-12">
              From the first call to care on site, every step is designed to save time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {steps.map((step) => (
                <div key={step.n} className="border-t-2 border-[#0F5132] pt-5">
                  <span className="text-[13px] font-mono font-semibold text-[#0F5132]">{step.n}</span>
                  <h3 className="text-xl font-semibold mt-2 mb-2">{step.title}</h3>
                  <p className="text-sm text-[#3C433F] leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What you get */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-5xl mb-3">Built for critical moments</h2>
            <p className="text-[#3C433F] max-w-2xl mb-10">
              Core capabilities you can rely on when every minute counts.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5">
              {[
                'GPS-based dispatch of the closest ambulance or responder',
                'Direct consultation with certified doctors, day or night',
                'Clinical triage and first-aid guidance while help is on the way',
                'Secure handling of patient records and emergency contacts',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#3C433F]">
                  <ShieldCheck className="w-5 h-5 text-[#0F5132] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA band */}
        <section className="bg-[#111312] text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div>
              <h2 className="text-3xl md:text-5xl leading-tight text-white mb-3">Every minute counts.</h2>
              <p className="text-white/70 max-w-xl">
                Start an emergency request now and our response team will take it from there.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/emergency"
                className="inline-flex h-12 items-center justify-center bg-[#0F5132] px-7 text-[15px] font-semibold text-white hover:bg-[#0A3B24] transition-colors"
              >
                Request help
              </Link>
              <a
                href="tel:+2348012345678"
                className="inline-flex h-12 items-center justify-center gap-2 border border-white/30 px-7 text-[15px] font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="w-4 h-4" /> Call emergency line
              </a>
            </div>
          </div>
        </section>
      </main>

      <EmergencyFloatingButton />
      <CookieConsent />
    </>
  );
};

export default HomePage;
