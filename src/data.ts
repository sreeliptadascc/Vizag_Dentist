/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Testimonial, FAQItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'cleaning',
    name: 'Teeth Cleaning & Scaling',
    benefit: 'Remove plaque, deep tartar, and yellow stains for a fresh, healthy smile',
    consultationDuration: '10-15 mins',
    treatmentDuration: '30-45 mins',
    priceRange: '₹999 - ₹1,999',
    popular: false,
  },
  {
    id: 'rct',
    name: 'Painless Root Canal',
    benefit: 'Save infected teeth and eliminate severe toothache with single-visit RCT',
    consultationDuration: '15 mins',
    treatmentDuration: '45-60 mins',
    priceRange: '₹2,999 - ₹5,499',
    popular: true,
  },
  {
    id: 'whitening',
    name: 'Teeth Whitening',
    benefit: 'Brighten your smile up to 8 shades in a single clinical visit',
    consultationDuration: '10 mins',
    treatmentDuration: '45-60 mins',
    priceRange: '₹4,999 - ₹8,499',
    popular: false,
  },
  {
    id: 'implants',
    name: 'Lifetime Dental Implants',
    benefit: 'Permanent, natural-looking tooth replacement with lifetime warranty',
    consultationDuration: '20 mins',
    treatmentDuration: '2-session procedure',
    priceRange: '₹18,000 - ₹32,000',
    popular: true,
  },
  {
    id: 'aligners',
    name: 'Clear Aligners & Braces',
    benefit: 'Straighten teeth completely invisibly and comfortably without painful wires',
    consultationDuration: '15 mins',
    treatmentDuration: '6-12 months treatment',
    priceRange: '₹25,000 - ₹85,000',
    popular: false,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sravani Rao',
    rating: 5,
    comment: 'I was extremely scared of root canals, but Dr. Aditya made it completely painless. The clinic is beautiful, ultra-clean, and the staff is very warm. Highly recommend for families!',
    treatment: 'Root Canal Treatment',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
    date: '1 week ago',
  },
  {
    id: 't2',
    name: 'Raj Naidu',
    rating: 5,
    comment: 'Got a dental implant done for my missing front tooth. Dr. Aditya Verma explained the entire procedure beautifully. Perfect outcome, looks and feels 100% natural. Rates are also very transparent.',
    treatment: 'Dental Implant',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    date: '3 weeks ago',
  },
  {
    id: 't3',
    name: 'Kiran Kumar',
    rating: 5,
    comment: 'Superb experience with scaling and teeth cleaning. They show you everything on the dental screen beforehand. No hidden charges, no painful drilling, extremely gentle and fast!',
    treatment: 'Teeth Cleaning',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    date: '1 month ago',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'Is the treatment painful?',
    answer: 'No! We use advanced computer-guided anaesthesia, premium topical numbing gels, and gentle, minimally-invasive techniques. More than 95% of our patients report feeling absolutely zero pain during their treatments.',
  },
  {
    question: 'Do you accept insurance and cards?',
    answer: 'Yes! We accept all major health and dental insurance carriers, cashless corporate cards, credit/debit cards, UPI/GPay, and offer 0% EMI options for implants and aligners.',
  },
  {
    question: 'Can I book a same-day appointment?',
    answer: 'Absolutely. We reserve 3-4 slots daily specifically for urgent inquiries coming from our Meta Ads campaigns. Submit the form above or click our WhatsApp button to lock your slot instantly.',
  },
  {
    question: 'What are your clinic timings and location?',
    answer: 'We are open Monday to Saturday, 8:00 AM to 8:00 PM. We are located centrally in MVP Colony, Visakhapatnam, with ample parking spaces.',
  },
  {
    question: 'Are dental treatments safe and sterile?',
    answer: 'Your health is our ultimate priority. We follow rigid hospital-grade sterilization protocols. We employ a 4-step Autoclave process, 100% disposable patient kits, and continuous clinical air purification.',
  },
  {
    question: 'Do you treat children and seniors?',
    answer: 'Yes, we are a comprehensive family dental clinic. Dr. Aditya is highly experienced in handling pediatric dental care gently, as well as complex geriatric treatments for seniors.',
  },
];

export const INSURANCE_PROVIDERS = [
  { name: 'Star Health', logo: '🛡️' },
  { name: 'ICICI Lombard', logo: '💎' },
  { name: 'HDFC Ergo', logo: '🏦' },
  { name: 'Niva Bupa', logo: '🩺' },
  { name: 'Care Insurance', logo: '❤️' },
];
