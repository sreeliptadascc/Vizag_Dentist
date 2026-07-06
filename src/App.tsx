/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  Clock, 
  Star, 
  Shield, 
  CheckCircle, 
  Calendar, 
  Sparkles, 
  Award, 
  ThumbsUp, 
  HeartHandshake, 
  ChevronDown, 
  ArrowRight,
  Map,
  BadgeAlert,
  Sliders,
  Check,
  Stethoscope
} from 'lucide-react';
import BookingForm from './components/BookingForm';
import AdminPortal from './components/AdminPortal';
import { SERVICES, TESTIMONIALS, FAQS, INSURANCE_PROVIDERS } from './data';
import { Appointment } from './types';

// Image constants from generated assets
const IMG_DOCTOR_PORTRAIT = '/src/assets/images/doctor_portrait_1783359180139.jpg';
const IMG_CLINIC_INTERIOR = '/src/assets/images/clinic_interior_1783359194446.jpg';
const IMG_CONFIDENT_SMILE = '/src/assets/images/confident_smile_1783359209049.jpg';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].id);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const formSectionRef = useRef<HTMLDivElement>(null);
  const servicesSectionRef = useRef<HTMLDivElement>(null);

  // Monitor scrolling to show sticky CTA bottom bar on mobile
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = (serviceId?: string) => {
    if (serviceId) {
      setSelectedService(serviceId);
    }
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleBookingSuccess = (newApt: Appointment) => {
    // Increment refresh trigger to update live bookings counter & admin drawer
    setRefreshTrigger(prev => prev + 1);
  };

  // Calculate live booking stats from localStorage for visual dynamic social proof
  const [bookingCount, setBookingCount] = useState(14);
  useEffect(() => {
    const existing = localStorage.getItem('vizag_appointments');
    if (existing) {
      const list = JSON.parse(existing);
      setBookingCount(14 + list.length);
    }
  }, [refreshTrigger]);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans selection:bg-brand-100 selection:text-brand-900 overflow-x-hidden">
      
      {/* Meta Ad Banner Notification */}
      <div className="bg-gradient-to-r from-brand-800 to-brand-950 text-white text-xs sm:text-sm py-2.5 px-4 font-semibold text-center flex items-center justify-center gap-2 relative z-30 shadow-sm">
        <span className="bg-brand-500 text-white text-[10px] uppercase px-2 py-0.5 rounded-full font-mono animate-pulse">LIVE</span>
        <span>🔥 META SPECIAL: Get 10% Off Smile Aligners & Free Dental X-ray this week!</span>
        <button 
          onClick={() => scrollToForm('aligners')}
          className="underline hover:text-brand-100 transition-colors hidden sm:inline ml-1 text-xs"
        >
          Claim Offer &rarr;
        </button>
      </div>

      {/* Main App Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-gray-100 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative shrink-0">
              <img 
                src={IMG_DOCTOR_PORTRAIT} 
                alt="Dr. Aditya" 
                referrerPolicy="no-referrer"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl object-cover border-2 border-brand-500 shadow-md shadow-brand-500/10"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-brand-600 border-2 border-white flex items-center justify-center shadow-xs">
                <Stethoscope className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-gray-900 tracking-tight font-display">
                Dr. Aditya's <span className="text-brand-600">Dental Studio</span>
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-500 font-medium">Vizag's Trusted Smile & Implant Care</p>
            </div>
          </div>

          {/* Quick Contacts Header (Desktop) */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-gray-400 font-medium">Clinic Timings</p>
                <p className="text-gray-800 font-bold">Mon - Sat: 8 AM - 8 PM</p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-gray-400 font-medium">MVP Colony Clinic</p>
                <p className="text-gray-800 font-bold">Opp. MVP Double Road, Vizag</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a 
                href="tel:+919848123456" 
                className="bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold px-4 py-2 rounded-xl border border-brand-100 transition-all flex items-center gap-1.5 text-xs"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call +91 98481 23456</span>
              </a>
            </div>
          </div>

          {/* Sticky Action and Portal Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsAdminOpen(true)}
              className="bg-slate-900 hover:bg-slate-800 text-slate-100 text-xs font-bold px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 border border-slate-700 shadow-sm"
              title="Admin Mode - View submissions in real time"
              id="admin-portal-trigger"
            >
              <Sliders className="w-3.5 h-3.5 text-brand-400" />
              <span className="hidden sm:inline">Admin Demo</span>
            </button>

            <button
              onClick={() => scrollToForm()}
              className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold px-4 py-2 rounded-lg shadow-md shadow-brand-500/15 active:scale-95 transition-all"
            >
              Book Now
            </button>
          </div>
        </div>
      </header>

      {/* Hero / Header Section with Booking Form */}
      <section ref={formSectionRef} className="relative bg-gradient-to-b from-blue-50/70 via-white to-white py-10 sm:py-16 lg:py-20 overflow-hidden border-b border-gray-100">
        
        {/* Ambient background decoration */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[1000px] h-[350px] bg-gradient-to-tr from-brand-100/30 to-brand-200/20 blur-3xl rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-800 border border-amber-100 shadow-xs">
                ✨ Same-Day Emergency Bookings Available
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight font-display leading-[1.1]">
                Get a Healthier, Glowing Smile in <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-800">MVP Colony, Vizag</span>
              </h2>

              <p className="text-gray-600 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Expert dental care shouldn't come with stress. Dr. Aditya Verma provides modern, completely painless treatments with transparent billing & flexible clinical slots.
              </p>

              {/* Trust Strip Metrics */}
              <div className="pt-2">
                <div className="inline-grid grid-cols-3 gap-3 sm:gap-6 text-left bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                  <div>
                    <span className="block text-xl sm:text-2xl font-extrabold text-brand-600 font-display">14+ Yrs</span>
                    <span className="text-[10px] sm:text-xs text-gray-400 font-medium uppercase tracking-wider">Experience</span>
                  </div>
                  <div className="border-l border-gray-100 pl-3 sm:pl-6">
                    <span className="block text-xl sm:text-2xl font-extrabold text-brand-600 font-display">12K+</span>
                    <span className="text-[10px] sm:text-xs text-gray-400 font-medium uppercase tracking-wider">Patients Treated</span>
                  </div>
                  <div className="border-l border-gray-100 pl-3 sm:pl-6">
                    <span className="block text-xl sm:text-2xl font-extrabold text-brand-600 font-display flex items-center gap-1">
                      4.9★
                    </span>
                    <span className="text-[10px] sm:text-xs text-gray-400 font-medium uppercase tracking-wider">Google Rating</span>
                  </div>
                </div>
              </div>

              {/* Live proof banner */}
              <div className="flex items-center justify-center lg:justify-start gap-2 text-xs text-gray-500 bg-slate-100/60 py-2 px-3.5 rounded-lg w-fit mx-auto lg:mx-0">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>
                  <strong>{bookingCount} slots locked today</strong> in MVP Colony clinic. Reserve yours below!
                </span>
              </div>

              {/* Trust Icons Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 max-w-lg sm:max-w-none mx-auto lg:mx-0 text-left">
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-700 bg-white p-3 rounded-xl border border-gray-50 shadow-xs">
                  <Shield className="w-4 h-4 text-brand-500 shrink-0" />
                  <span>100% Sterile Lab</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-700 bg-white p-3 rounded-xl border border-gray-50 shadow-xs">
                  <Award className="w-4 h-4 text-brand-500 shrink-0" />
                  <span>MDS Specialist</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-700 bg-white p-3 rounded-xl border border-gray-50 shadow-xs">
                  <HeartHandshake className="w-4 h-4 text-brand-500 shrink-0" />
                  <span>Zero-Pain Method</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-gray-700 bg-white p-3 rounded-xl border border-gray-50 shadow-xs">
                  <ThumbsUp className="w-4 h-4 text-brand-500 shrink-0" />
                  <span>Transparent Price</span>
                </div>
              </div>
            </div>

            {/* Hero Right: Booking Form */}
            <div className="lg:col-span-5 flex justify-center w-full relative">
              {/* Highlight background glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-100 to-brand-200 rounded-3xl blur-xl opacity-30 -z-10" />
              <BookingForm 
                selectedServiceId={selectedService} 
                onSuccess={handleBookingSuccess} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Trust Strip Banner */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Hassle-Free Care</span>
              <h4 className="text-sm sm:text-base font-bold text-gray-800">
                We accept major Health Insurances & Cashless Panels
              </h4>
              <p className="text-xs text-gray-500 mt-0.5">Contact us to verify your corporate panel eligibility</p>
            </div>
            
            {/* Insurance Logos / representation */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {INSURANCE_PROVIDERS.map((ins, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-50 border border-gray-100 rounded-xl text-xs font-bold text-slate-700 hover:bg-blue-50/50 hover:border-blue-100 transition-colors"
                >
                  <span className="text-base leading-none">{ins.logo}</span>
                  <span>{ins.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesSectionRef} className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full">
              Clinical Specialties
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display mt-3">
              Popular Dental Treatments in Vizag
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">
              Select a service below to pre-fill the scheduler and lock your clinical slot instantly.
            </p>
          </div>

          {/* Service Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const isPopular = service.popular;
              return (
                <motion.div
                  key={service.id}
                  whileHover={{ y: -4 }}
                  className={`bg-white rounded-2xl p-6 border transition-all relative flex flex-col justify-between ${
                    isPopular 
                      ? 'border-brand-500/30 shadow-md shadow-brand-500/5' 
                      : 'border-gray-100 hover:shadow-md'
                  }`}
                >
                  {isPopular && (
                    <span className="absolute -top-3 right-4 bg-brand-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3 fill-current" /> MOST POPULAR
                    </span>
                  )}

                  <div>
                    <h4 className="text-lg font-bold text-gray-900 font-display mb-2">{service.name}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed mb-4">{service.benefit}</p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-gray-100/80">
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-400">
                      <div>
                        <span>Consultation:</span>
                        <strong className="block text-gray-700 font-medium mt-0.5">{service.consultationDuration}</strong>
                      </div>
                      <div>
                        <span>Procedure:</span>
                        <strong className="block text-gray-700 font-medium mt-0.5">{service.treatmentDuration}</strong>
                      </div>
                    </div>

                    <div className="flex justify-between items-center bg-slate-50/70 p-2.5 rounded-xl border border-gray-100">
                      <div>
                        <span className="text-[10px] text-gray-400 block uppercase font-semibold">Estimate</span>
                        <span className="text-sm font-extrabold text-brand-700 font-mono">{service.priceRange}</span>
                      </div>
                      
                      <button
                        onClick={() => scrollToForm(service.id)}
                        className="bg-brand-50 hover:bg-brand-600 text-brand-700 hover:text-white transition-all text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1"
                      >
                        <span>Select</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Builder: Meet Dr. Aditya Verma (MDS) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Dr. Portrait generated Image */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="absolute -inset-3 bg-gradient-to-br from-brand-100 to-brand-200 rounded-3xl blur-lg opacity-40 -z-10" />
              
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white max-w-sm w-full">
                <img 
                  src={IMG_DOCTOR_PORTRAIT} 
                  alt="Dr. Aditya Verma - MDS Dentist" 
                  className="w-full h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl border border-slate-100 shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-sm">Dr. Aditya Verma</h5>
                      <p className="text-xs text-gray-500">BDS, MDS (Implantologist)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Qualifications & Care Bio */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full">
                Lead Prosthodontist & Implantologist
              </span>
              
              <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display">
                Restoring Confidence, One Smile At A Time
              </h3>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                "Hello, I am Dr. Aditya Verma. At my Vizag clinic, we believe that dental visits should be something you look forward to. We have incorporated leading-edge computerized equipment to guarantee completely painless scaling, implants, and root canals. We enforce rigorous hospital sterilization standards for every single instrument."
              </p>

              {/* Bullet details */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm">Specialized MDS Qualification</h5>
                    <p className="text-xs text-gray-500">Completed Masters in Prosthodontics, specializing in dental implants and cosmetic crowns.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm">14+ Years of Clinical Practice</h5>
                    <p className="text-xs text-gray-500">Successfully completed thousands of aesthetic crowns, veneers, and oral rehabilitations in Vizag.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm">State-of-the-Art Clinic</h5>
                    <p className="text-xs text-gray-500">We utilize ultra-low radiation digital X-Rays, intraoral cameras, and automated sterilizers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm">100% Painless Techniques</h5>
                    <p className="text-xs text-gray-500">Special techniques to minimize patient anxiety, ideal for children and elders alike.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Visual Storytelling: How it Works */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full">
              Your Journey
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display mt-3">
              How It Works: Smile transformation in 4 Steps
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">
              Simple, transparent, and completely comfortable process from booking to treatment.
            </p>
          </div>

          {/* Steps Timeline */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            
            {/* Step 1 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs relative">
              <span className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-brand-600 text-white font-extrabold text-sm flex items-center justify-center font-mono">
                01
              </span>
              <div className="pt-2">
                <h4 className="font-bold text-gray-900 text-base mb-1.5 font-display">Book Online</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Fill in the quick 4-field scheduler on top. Pick your preferred service & clinical timings.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs relative">
              <span className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-brand-500 text-white font-extrabold text-sm flex items-center justify-center font-mono">
                02
              </span>
              <div className="pt-2">
                <h4 className="font-bold text-gray-900 text-base mb-1.5 font-display">WhatsApp Lock</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Our coordinator will instantly send a confirmation receipt on WhatsApp and lock your selected slot.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs relative">
              <span className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-brand-600 text-white font-extrabold text-sm flex items-center justify-center font-mono">
                03
              </span>
              <div className="pt-2">
                <h4 className="font-bold text-gray-900 text-base mb-1.5 font-display">Visit & Diagnose</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Meet Dr. Aditya. Enjoy a zero-pain diagnosis with intraoral cameras and direct projection screens.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs relative">
              <span className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-brand-500 text-white font-extrabold text-sm flex items-center justify-center font-mono">
                04
              </span>
              <div className="pt-2">
                <h4 className="font-bold text-gray-900 text-base mb-1.5 font-display">Smile Confidently</h4>
                <p className="text-gray-500 text-xs leading-relaxed">
                  Walk out with custom care directions, transparent receipt copy, and a sparkling healthy smile!
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Builder & Visuals (Clinic interior & Confident smile) */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full">
              Clinic Gallery & Standards
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display mt-3">
              Modern Facilities & Real Outcomes
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">
              Step into an environment where professional hygiene protocols meet compassionate, high-tech dental craftsmanship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            
            {/* Treatment Room Details */}
            <div className="bg-slate-50 rounded-2xl overflow-hidden border border-gray-100 flex flex-col justify-between">
              <div className="relative h-[250px] w-full">
                <img 
                  src={IMG_CLINIC_INTERIOR} 
                  alt="Modern Dental Clinic treatment room MVP Colony" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[11px] px-3 py-1 rounded-full font-semibold border border-white/20">
                  MVP Colony Clinic Treatment Room
                </span>
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <h4 className="text-lg font-bold text-gray-900 font-display">Ultra-Hygienic Clinical Safety</h4>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  We maintain strict, hospital-grade sanitation to eliminate cross-infection risks. Every instrument undergoes chemical wash, ultrasonic cleaning, and sterilization in our high-pressure autoclave.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded">🛡️ Class-B Autoclave</span>
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded">🧪 100% Disposable Kits</span>
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded">💨 Air-Filtered Cabins</span>
                </div>
              </div>
            </div>

            {/* Confident smile result */}
            <div className="bg-slate-50 rounded-2xl overflow-hidden border border-gray-100 flex flex-col justify-between">
              <div className="relative h-[250px] w-full">
                <img 
                  src={IMG_CONFIDENT_SMILE} 
                  alt="Beautiful healthy aesthetic smile dentistry result Vizag" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-brand-600 text-white text-[11px] px-3 py-1 rounded-full font-semibold">
                  Aesthetic Result Highlight
                </span>
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <h4 className="text-lg font-bold text-gray-900 font-display">Smile Makeovers & Alignment</h4>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                  Whether you need simple scaling, teeth whitening for a wedding, clear aligners to fix spacing, or implants to restore your smile structure, we offer dental aesthetics tailored precisely to your facial shape.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="bg-brand-50 text-brand-800 text-[10px] font-bold px-2.5 py-1 rounded">🦷 Clear Aligners</span>
                  <span className="bg-brand-50 text-brand-800 text-[10px] font-bold px-2.5 py-1 rounded">💎 Porcelain Veneers</span>
                  <span className="bg-brand-50 text-brand-800 text-[10px] font-bold px-2.5 py-1 rounded">⚡ Whitening (Bleaching)</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials section */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full">
              Patient Testimonials
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display mt-3">
              Rated 4.9★ by 1,200+ Patients in Vizag
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">
              Read real feedback from neighbors in MVP Colony and Visakhapatnam who achieved their dream smiles.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <div 
                key={review.id}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs flex flex-col justify-between"
              >
                <div>
                  {/* Rating stars */}
                  <div className="flex gap-1 mb-4 text-amber-400">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed italic mb-4">
                    "{review.comment}"
                  </p>
                </div>

                {/* Patient Profile info */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="w-10 h-10 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-bold text-gray-900 text-xs sm:text-sm">{review.name}</h5>
                    <p className="text-[10px] text-gray-400 font-medium">Treatment: {review.treatment}</p>
                    <span className="text-[9px] text-slate-300 font-mono block mt-0.5">{review.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Review Stats badge callout */}
          <div className="mt-8 bg-white p-4 rounded-xl border border-gray-100 text-center max-w-lg mx-auto text-xs font-semibold text-gray-700 flex items-center justify-center gap-2">
            <span className="text-base">⭐</span>
            <span>Google Reviews: <strong>4.9/5 stars</strong> based on 1,214 independent patient verifications.</span>
          </div>

        </div>
      </section>

      {/* Office Hours & Maps Contact Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Column: Direct contact info */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              
              <div>
                <span className="text-xs font-bold text-brand-700 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full">
                  Contact & Hours
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display mt-3">
                  Visit Dr. Aditya's Dental Studio
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm mt-2 leading-relaxed">
                  We are conveniently located centrally in MVP Colony, making it incredibly easy for patients across Vizag (MVP, Beach Road, Seethammadhara, Maddilapalem) to visit.
                </p>
              </div>

              {/* Specific info items */}
              <div className="space-y-4">
                
                {/* Office Timings */}
                <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-gray-100">
                  <Clock className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Office Timings</h5>
                    <p className="text-sm font-extrabold text-brand-700 mt-1">Monday to Saturday: 8:00 AM – 8:00 PM</p>
                    <p className="text-[11px] text-red-500 font-semibold mt-0.5">⚠️ Closed on Sundays (Emergency calls only)</p>
                  </div>
                </div>

                {/* Clinic Location Address */}
                <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-gray-100">
                  <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Clinic Address</h5>
                    <p className="text-xs sm:text-sm text-gray-700 mt-1 font-semibold">
                      Plot 42, Sector 1, MVP Colony, Visakhapatnam, Andhra Pradesh 530017
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5 font-medium">📍 Landmark: Opp. MVP Double Road, near MVP Police Station</p>
                  </div>
                </div>

                {/* Quick Call details */}
                <div className="grid grid-cols-2 gap-3">
                  <a 
                    href="tel:+919848123456" 
                    className="bg-brand-50 hover:bg-brand-100 border border-brand-100 text-brand-700 p-3 rounded-xl transition-all block text-center"
                  >
                    <span className="text-[10px] uppercase font-bold text-brand-600 block mb-1">Click to Call</span>
                    <strong className="text-xs sm:text-sm font-extrabold block text-brand-900 font-mono">+91 98481 23456</strong>
                  </a>
                  
                  <a 
                    href="https://wa.me/919848123456" 
                    target="_blank"
                    rel="noreferrer"
                    className="bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-700 p-3 rounded-xl transition-all block text-center"
                  >
                    <span className="text-[10px] uppercase font-bold text-emerald-600 block mb-1">WhatsApp Book</span>
                    <strong className="text-xs sm:text-sm font-extrabold block text-emerald-900 font-mono">+91 98481 23456</strong>
                  </a>
                </div>

              </div>

              {/* Cashless/Credit badge info */}
              <div className="text-xs text-gray-500 border-t border-gray-100 pt-4 flex items-center gap-1.5 justify-center lg:justify-start">
                <span className="text-brand-500 text-sm">💳</span>
                <span>We support UPI, Cards, GPay, PhonePe, and zero-percent dental EMIs.</span>
              </div>

            </div>

            {/* Right Column: Google Maps Embed */}
            <div className="lg:col-span-7 bg-slate-100 rounded-2xl overflow-hidden border border-gray-100 shadow-xs h-[300px] lg:h-auto min-h-[320px] relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.2223403212713!2d83.3323451!3d17.7441113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39433bf9e34e79%3A0xc3faeb8d0092c6b4!2sMVP%20Colony%2C%20Visakhapatnam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer"
                title="Google Map MVP Colony Vizag"
              />
            </div>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-brand-600 uppercase tracking-widest bg-brand-50 px-3 py-1 rounded-full">
              Patient Queries
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight font-display mt-3">
              Frequently Asked Questions
            </h3>
            <p className="text-gray-500 text-xs sm:text-sm mt-2">
              Addressing key hesitations about safety, pricing, insurance, and treatment comfort.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-3.5">
            {FAQS.map((faq, index) => {
              const isOpen = activeFaqIndex === index;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-xl border border-gray-100/80 shadow-xs overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFaqIndex(isOpen ? null : index)}
                    className="w-full text-left px-5 py-4 flex justify-between items-center gap-4 hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="font-bold text-gray-900 text-xs sm:text-sm font-display leading-snug">
                      {faq.question}
                    </span>
                    <span className={`text-brand-500 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-5 pb-4 text-xs sm:text-sm text-gray-500 leading-relaxed border-t border-gray-50 pt-3">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Final Urgency Call to Action Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-tr from-brand-900 via-slate-900 to-slate-950 text-white relative overflow-hidden">
        
        {/* Background glow overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6 relative z-10">
          
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-brand-500/20 text-brand-300 border border-brand-500/30">
            ⏰ Limited Spots Left for This Week
          </span>

          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-display">
            Ready to Smile Confidently?
          </h3>

          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Don't let dental hesitation hold you back. Schedule your free diagnostic consultation in MVP Colony today. Lock your priority slot online in 30 seconds!
          </p>

          {/* Core Action Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToForm()}
              className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg active:scale-95 transition-all text-sm flex items-center justify-center gap-2"
            >
              <span>Book Appointment Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="tel:+919848123456"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-all text-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call +91 98481 23456</span>
            </a>
          </div>

          {/* Social Proof subtext */}
          <div className="pt-2 text-xs text-slate-400">
            <span>✅ Same-Day Confirmations • No Payment Stress • Free Digital Diagnostics</span>
          </div>

        </div>
      </section>

      {/* Humble Footer */}
      <footer className="bg-slate-950 py-10 text-slate-500 text-xs border-t border-slate-900/60 pb-28 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Logo */}
            <div className="text-center md:text-left">
              <h5 className="font-extrabold text-slate-300 font-display">Dr. Aditya's Dental Studio</h5>
              <p className="text-[10px] text-slate-500 mt-1">Providing safe, modern family oral healthcare in MVP Colony, Visakhapatnam since 2012.</p>
            </div>

            {/* Legal / Notes */}
            <div className="text-center md:text-right space-y-1 text-[10px]">
              <p>© {new Date().getFullYear()} Dr. Aditya Verma Dental Studio. All rights reserved.</p>
              <p>Clinic location: Plot 42, Sector 1, MVP Colony, Vizag. Registration No: AP/MC/58231.</p>
              <p className="text-[9px] text-slate-600">Disclaimer: This landing page is part of a Meta Ads optimization program. Rates & offers are subject to change.</p>
            </div>

          </div>
        </div>
      </footer>

      {/* STICKY ELEMENTS (MOBILE ONLY) */}
      
      {/* Floating Sticky Bottom CTA bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 p-3.5 z-40 shadow-xl flex items-center gap-3 sm:hidden"
          >
            <div className="flex-1">
              <span className="text-[10px] text-amber-600 font-bold block">🚨 Urgent: Slots filling fast</span>
              <span className="text-xs font-bold text-gray-900">Dr. Aditya Verma, MDS</span>
            </div>
            
            <button
              onClick={() => scrollToForm()}
              className="bg-brand-600 text-white font-extrabold text-xs px-5 py-3 rounded-xl flex items-center gap-1.5 active:scale-95 shadow-md shadow-brand-500/10"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating sticky WhatsApp Button (Always visible bottom corner) */}
      <a
        href="https://wa.me/919848123456?text=Hi%20Dr.%20Aditya%20Verma,%20I'm%20visiting%20your%20landing%20page%20and%20want%20to%20book%20a%20dental%20appointment%20in%20MVP%20Colony.%20Please%20suggest%20slots."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-20 sm:bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg shadow-emerald-600/30 active:scale-90 transition-all group"
        title="Quick Chat with Clinic Representative"
      >
        <MessageSquare className="w-5.5 h-5.5 sm:w-6 sm:h-6 fill-current animate-pulse group-hover:scale-110 transition-transform" />
      </a>

      {/* Admin Demo Drawer Portal */}
      <AdminPortal 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
        triggerRefresh={refreshTrigger} 
      />

    </div>
  );
}
