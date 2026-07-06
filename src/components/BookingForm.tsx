/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Phone, User, Stethoscope, CheckCircle2, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../data';
import { Appointment } from '../types';

interface BookingFormProps {
  onSuccess?: (appointment: Appointment) => void;
  selectedServiceId?: string;
}

export default function BookingForm({ onSuccess, selectedServiceId }: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => {
    const today = new Date();
    // Format to YYYY-MM-DD
    return today.toISOString().split('T')[0];
  });
  const [serviceId, setServiceId] = useState(selectedServiceId || SERVICES[0].id);
  const [timeSlot, setTimeSlot] = useState('09:00 AM');
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<Appointment | null>(null);

  // Get minimum date (today)
  const todayStr = new Date().toISOString().split('T')[0];

  // Get available time slots for Vizag dentist (8:00 AM - 8:00 PM)
  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
    '02:30 PM', '03:30 PM', '04:30 PM', '05:30 PM', '06:30 PM'
  ];

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = 'Name is required';
    if (!phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      tempErrors.phone = 'Enter a valid 10-digit Indian phone number';
    }
    if (!date) tempErrors.date = 'Preferred date is required';
    
    // Check if date is Sunday
    if (date) {
      const selectedDate = new Date(date);
      if (selectedDate.getDay() === 0) {
        tempErrors.date = 'We are closed on Sundays. Please select Mon - Sat.';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate fast API request
    setTimeout(() => {
      const selectedService = SERVICES.find(s => s.id === serviceId);
      const newAppointment: Appointment = {
        id: 'APT-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
        name: name.trim(),
        phone: phone.trim(),
        date: date,
        timeSlot: timeSlot,
        serviceId: serviceId,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      // Save to localStorage
      const existing = localStorage.getItem('vizag_appointments');
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(newAppointment);
      localStorage.setItem('vizag_appointments', JSON.stringify(list));

      setIsSubmitting(false);
      setSuccessData(newAppointment);

      // Trigger custom parent updates
      if (onSuccess) {
        onSuccess(newAppointment);
      }

      // Track standard custom event if exists
      if ((window as any).gtag) {
        (window as any).gtag('event', 'lead_booking', {
          service: selectedService?.name,
          date: date
        });
      }
    }, 900);
  };

  const getWhatsAppLink = (apt: Appointment) => {
    const serviceName = SERVICES.find(s => s.id === apt.serviceId)?.name || 'Consultation';
    const formattedDate = new Date(apt.date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    const message = `Hi Dr. Aditya, I booked an appointment via Meta Ads under the name *${apt.name}* (${apt.phone}) for *${serviceName}* on *${formattedDate}* at *${apt.timeSlot}*. Please confirm my slot! Code: ${apt.id}`;
    return `https://wa.me/919848123456?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-blue-100 p-6 sm:p-8 max-w-md w-full mx-auto relative overflow-hidden">
      {/* Decorative colored badge on top */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-600" />
      
      <AnimatePresence mode="wait">
        {!successData ? (
          <motion.div
            key="booking-form-fields"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-600 animate-pulse" />
                Same-Day Slot Available
              </span>
              <h3 className="text-xl font-bold text-gray-900 font-display">Book Free Consultation</h3>
              <p className="text-gray-500 text-xs mt-1">Get immediate pricing & expert advice in 15 mins.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Your Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors(prev => ({ ...prev, name: '' }));
                    }}
                    placeholder="Enter name"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-lg border bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                      errors.name ? 'border-red-300 focus:ring-red-200' : 'border-slate-200 focus:ring-brand-500 focus:border-brand-500'
                    }`}
                  />
                </div>
                {errors.name && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs mt-1 ml-1">{errors.name}</motion.p>
                )}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Phone Number</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400 font-semibold text-sm">
                    +91
                  </span>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => {
                      // Only numbers
                      const val = e.target.value.replace(/\D/g, '');
                      setPhone(val);
                      if (errors.phone) setErrors(prev => ({ ...prev, phone: '' }));
                    }}
                    placeholder="98765 43210"
                    className={`w-full pl-12 pr-4 py-2.5 rounded-lg border bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                      errors.phone ? 'border-red-300 focus:ring-red-200' : 'border-slate-200 focus:ring-brand-500 focus:border-brand-500'
                    }`}
                  />
                </div>
                {errors.phone && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs mt-1 ml-1">{errors.phone}</motion.p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Date Selection */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Select Date</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                      <Calendar className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="date"
                      min={todayStr}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors(prev => ({ ...prev, date: '' }));
                      }}
                      className={`w-full pl-8.5 pr-2 py-2.5 rounded-lg border bg-slate-50 text-xs focus:outline-none focus:ring-2 focus:bg-white transition-all ${
                        errors.date ? 'border-red-300 focus:ring-red-200 font-medium' : 'border-slate-200 focus:ring-brand-500 focus:border-brand-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Time Slot */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Select Time</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border bg-slate-50 text-xs focus:outline-none focus:ring-2 focus:bg-white focus:border-brand-500 transition-all border-slate-200 focus:ring-brand-500"
                  >
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>
              {errors.date && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-xs mt-1 ml-1">{errors.date}</motion.p>
              )}

              {/* Service Selection */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">What Service Do You Need?</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                    <Stethoscope className="w-4 h-4" />
                  </span>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:bg-white focus:border-brand-500 transition-all border-slate-200 appearance-none focus:ring-brand-500"
                  >
                    {SERVICES.map(service => (
                      <option key={service.id} value={service.id}>
                        {service.name} {service.popular ? '(Recommended)' : ''}
                      </option>
                    ))}
                  </select>
                  <span className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 pointer-events-none text-xs">
                    ▼
                  </span>
                </div>
              </div>

              {/* Urgent Callout */}
              <div className="bg-amber-50/70 border border-amber-100/80 rounded-xl p-3 text-[11px] text-amber-800 flex items-start gap-2">
                <span className="text-base leading-none">⏱️</span>
                <div>
                  <span className="font-semibold">Limited same-day slots available:</span> Fill out the form above to lock in your preferred timing instantly. Dr. Aditya Verma will personally review your case.
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg shadow-blue-100 hover:shadow-blue-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:pointer-events-none"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Reserving Slot...</span>
                  </>
                ) : (
                  <>
                    <span>Book Appointment Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
              
              <div className="flex items-center justify-center gap-1.5 text-center text-gray-400 text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-tealbrand-500" />
                <span>Your contact info is 100% confidential & secure.</span>
              </div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="booking-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-4"
          >
            <div className="w-16 h-16 bg-tealbrand-100 text-tealbrand-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 font-display mb-2">Slot Reserved!</h3>
            <p className="text-gray-500 text-sm mb-6 px-2">
              Thank you, <span className="font-semibold text-gray-800">{successData.name}</span>. Your request for <span className="font-semibold text-gray-800">{SERVICES.find(s => s.id === successData.serviceId)?.name}</span> has been logged.
            </p>

            <div className="bg-brand-50/50 rounded-2xl p-4 border border-brand-100 max-w-sm mx-auto text-left mb-6 space-y-2.5">
              <div className="flex justify-between items-center text-xs text-gray-500 pb-2 border-b border-brand-100/50">
                <span>Appointment Ref:</span>
                <span className="font-mono font-bold text-brand-700 bg-brand-100 px-2 py-0.5 rounded">{successData.id}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-gray-400 block">Preferred Date:</span>
                  <span className="font-semibold text-gray-800">
                    {new Date(successData.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 block">Preferred Time:</span>
                  <span className="font-semibold text-gray-800">{successData.timeSlot}</span>
                </div>
              </div>
            </div>

            {/* Crucial Action: WhatsApp Confirmation Nudge */}
            <div className="space-y-3">
              <p className="text-xs text-amber-700 font-medium bg-amber-50 rounded-lg p-2.5">
                👉 Click below to complete booking on WhatsApp now for <strong>instant confirmation</strong> in 2 minutes!
              </p>
              
              <a
                href={getWhatsAppLink(successData)}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg shadow-emerald-600/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Confirm on WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  setSuccessData(null);
                  setName('');
                  setPhone('');
                }}
                className="text-gray-500 hover:text-brand-600 text-xs font-medium underline transition-colors"
              >
                Submit another request
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
