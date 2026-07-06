/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Phone, Check, Ban, Trash2, Shield, Sparkles, BarChart3, Clock, Users } from 'lucide-react';
import { Appointment } from '../types';
import { SERVICES } from '../data';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRefresh: number;
}

export default function AdminPortal({ isOpen, onClose, triggerRefresh }: AdminPortalProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');

  const loadAppointments = () => {
    const existing = localStorage.getItem('vizag_appointments');
    if (existing) {
      setAppointments(JSON.parse(existing));
    } else {
      // Seed with some mock bookings so it doesn't look completely empty on first view
      const mockSeeds: Appointment[] = [
        {
          id: 'APT-VER828',
          name: 'Priya Patnaik',
          phone: '9491234567',
          date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
          timeSlot: '11:00 AM',
          serviceId: 'rct',
          status: 'confirmed',
          createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        },
        {
          id: 'APT-VIZ109',
          name: 'Ramesh Babu',
          phone: '8919876543',
          date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
          timeSlot: '04:30 PM',
          serviceId: 'implants',
          status: 'pending',
          createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
        }
      ];
      localStorage.setItem('vizag_appointments', JSON.stringify(mockSeeds));
      setAppointments(mockSeeds);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadAppointments();
    }
  }, [isOpen, triggerRefresh]);

  const updateStatus = (id: string, newStatus: 'confirmed' | 'cancelled') => {
    const updated = appointments.map(apt => {
      if (apt.id === id) {
        return { ...apt, status: newStatus };
      }
      return apt;
    });
    localStorage.setItem('vizag_appointments', JSON.stringify(updated));
    setAppointments(updated);
  };

  const deleteAppointment = (id: string) => {
    const updated = appointments.filter(apt => apt.id !== id);
    localStorage.setItem('vizag_appointments', JSON.stringify(updated));
    setAppointments(updated);
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to clear all demo appointments?')) {
      localStorage.setItem('vizag_appointments', JSON.stringify([]));
      setAppointments([]);
    }
  };

  const filtered = appointments.filter(apt => {
    if (filter === 'all') return true;
    return apt.status === filter;
  });

  // Stats calculation
  const totalBookings = appointments.length;
  const confirmedCount = appointments.filter(a => a.status === 'confirmed').length;
  const pendingCount = appointments.filter(a => a.status === 'pending').length;

  const getServiceName = (id: string) => {
    return SERVICES.find(s => s.id === id)?.name || 'General Consultation';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            className="fixed inset-y-0 right-0 max-w-lg w-full bg-slate-900 text-slate-100 z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-950">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-tealbrand-500" />
                <div>
                  <h3 className="font-bold text-lg font-display tracking-tight flex items-center gap-1.5">
                    Vizag Dentist Portal
                    <span className="bg-tealbrand-500/20 text-tealbrand-400 text-[10px] px-2 py-0.5 rounded font-mono font-medium border border-tealbrand-500/30">DEMO</span>
                  </h3>
                  <p className="text-xs text-slate-400">Incoming Leads & Live Clinic Scheduler</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Info alert */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-xs text-slate-300 flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
                <p>
                  This dashboard replicates the real system the <strong>MVP Colony clinic staff</strong> views inside. All submissions made via the landing page form update here <strong>instantly in real time</strong>.
                </p>
              </div>

              {/* Stats overview */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-center">
                  <BarChart3 className="w-4 h-4 text-blue-400 mx-auto mb-1" />
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total Leads</span>
                  <span className="text-xl font-bold font-display text-white">{totalBookings}</span>
                </div>
                <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-center">
                  <Check className="w-4 h-4 text-tealbrand-500 mx-auto mb-1" />
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Confirmed</span>
                  <span className="text-xl font-bold font-display text-tealbrand-400">{confirmedCount}</span>
                </div>
                <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-center">
                  <Clock className="w-4 h-4 text-amber-500 mx-auto mb-1" />
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Pending</span>
                  <span className="text-xl font-bold font-display text-amber-400">{pendingCount}</span>
                </div>
              </div>

              {/* Booking List Section */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Scheduled Appointments</span>
                  {appointments.length > 0 && (
                    <button
                      onClick={clearAll}
                      className="text-[11px] text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Clear All
                    </button>
                  )}
                </div>

                {/* Filter Tabs */}
                <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
                  {(['all', 'pending', 'confirmed', 'cancelled'] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`flex-1 py-1.5 rounded-md font-medium capitalize transition-all ${
                        filter === f ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                {/* Appointment Cards */}
                <div className="space-y-3">
                  {filtered.length === 0 ? (
                    <div className="text-center py-12 bg-slate-950/40 rounded-xl border border-dashed border-slate-800 text-slate-500">
                      <Users className="w-8 h-8 mx-auto mb-2 text-slate-600" />
                      <p className="text-xs font-medium">No appointments match this filter</p>
                      <p className="text-[11px] text-slate-600 mt-1">Submit a new booking in the main form!</p>
                    </div>
                  ) : (
                    filtered.map(apt => (
                      <motion.div
                        key={apt.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="bg-slate-950 border border-slate-800/80 hover:border-slate-700 rounded-xl p-4 transition-all space-y-3"
                      >
                        {/* Top row */}
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-white text-sm">{apt.name}</h4>
                            <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                              <span className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-[10px] text-slate-300">{apt.id}</span>
                              • Requested via Meta Ads
                            </p>
                          </div>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${
                            apt.status === 'confirmed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                            apt.status === 'cancelled' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                            'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'
                          }`}>
                            {apt.status}
                          </span>
                        </div>

                        {/* Middle Details */}
                        <div className="grid grid-cols-2 gap-2 text-xs bg-slate-900/40 p-2.5 rounded-lg border border-slate-800">
                          <div>
                            <span className="text-slate-500 text-[10px] uppercase block">Treatment Requested</span>
                            <span className="font-medium text-slate-200 truncate block">{getServiceName(apt.serviceId)}</span>
                          </div>
                          <div>
                            <span className="text-slate-500 text-[10px] uppercase block">Phone Contact</span>
                            <span className="font-mono font-medium text-blue-400 hover:underline block flex items-center gap-1 mt-0.5">
                              <Phone className="w-3 h-3 text-slate-500" />
                              +91 {apt.phone}
                            </span>
                          </div>
                          <div className="col-span-2 pt-1 border-t border-slate-800/50 mt-1 flex items-center gap-1.5 text-slate-300">
                            <Calendar className="w-3.5 h-3.5 text-tealbrand-500" />
                            <span>
                              {new Date(apt.date).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                              })} at <strong className="text-white">{apt.timeSlot}</strong>
                            </span>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-2 justify-end pt-1">
                          {apt.status === 'pending' && (
                            <>
                              <button
                                onClick={() => updateStatus(apt.id, 'cancelled')}
                                className="px-2.5 py-1.5 text-xs text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 rounded-lg transition-all flex items-center gap-1"
                              >
                                <Ban className="w-3.5 h-3.5" /> Reject
                              </button>
                              <button
                                onClick={() => updateStatus(apt.id, 'confirmed')}
                                className="px-3 py-1.5 text-xs bg-tealbrand-600 hover:bg-tealbrand-700 text-white font-semibold rounded-lg transition-all flex items-center gap-1"
                              >
                                <Check className="w-3.5 h-3.5" /> Confirm Slot
                              </button>
                            </>
                          )}
                          
                          {apt.status !== 'pending' && (
                            <button
                              onClick={() => deleteAppointment(apt.id)}
                              className="p-1.5 text-slate-500 hover:text-red-400 rounded hover:bg-slate-900 transition-colors ml-auto"
                              title="Delete Lead Record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 text-center text-[10px] text-slate-500">
              Vizag Dentist Local Admin Dashboard • Local Storage Mode
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
