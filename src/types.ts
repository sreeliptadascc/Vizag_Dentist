/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Appointment {
  id: string;
  name: string;
  phone: string;
  date: string;
  timeSlot: string;
  serviceId: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Service {
  id: string;
  name: string;
  benefit: string;
  consultationDuration: string;
  treatmentDuration: string;
  priceRange: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  treatment: string;
  avatar: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
