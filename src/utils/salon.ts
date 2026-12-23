import {
  SALON_INFO,
  type GalleryCategory,
  type GalleryItem,
  type ServiceCategory,
  type ServiceItem,
} from '../data/salonData';

export interface BookingFormData {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

export interface ContactFormData {
  name: string;
  contact: string;
  subject: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function filterServices(
  services: ServiceItem[],
  category: ServiceCategory | 'all'
): ServiceItem[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((item) => item.category === category);
}

export function filterGallery(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function stepLightboxIndex(current: number, delta: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((current + delta) % total + total) % total;
}

export function validateBookingInput(data: BookingFormData): ValidationResult {
  const name = data.name.trim();
  const phoneDigits = data.phone.replace(/\D/g, '');
  if (!name) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (phoneDigits.length < 10) {
    return { valid: false, error: 'Please enter a valid 10-digit phone number.' };
  }
  if (!data.service.trim()) {
    return { valid: false, error: 'Please select a service for your appointment.' };
  }
  if (!data.date.trim()) {
    return { valid: false, error: 'Please choose a preferred appointment date.' };
  }
  if (!data.time.trim()) {
    return { valid: false, error: 'Please choose a preferred time slot.' };
  }
  return { valid: true };
}

export function validateContactInput(data: ContactFormData): ValidationResult {
  if (!data.name.trim()) {
    return { valid: false, error: 'Please enter your name.' };
  }
  if (!data.contact.trim()) {
    return { valid: false, error: 'Please enter a phone number or email address.' };
  }
  if (data.message.trim().length < 5) {
    return { valid: false, error: 'Please include a short message (at least 5 characters).' };
  }
  return { valid: true };
}

export function buildBookingWhatsAppUrl(data: BookingFormData): string {
  const lines = [
    `Hello ${SALON_INFO.name},`,
    'I would like to book an appointment:',
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Service: ${data.service.trim()}`,
    `Preferred Date: ${data.date.trim()}`,
    `Preferred Time: ${data.time.trim()}`,
  ];
  if (data.message.trim()) {
    lines.push(`Notes: ${data.message.trim()}`);
  }
  return `https://wa.me/${SALON_INFO.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildBookingMailtoUrl(data: BookingFormData): string {
  const subject = `Appointment Request — ${data.service.trim()} (${data.name.trim()})`;
  const bodyLines = [
    `Name: ${data.name.trim()}`,
    `Phone: ${data.phone.trim()}`,
    `Service: ${data.service.trim()}`,
    `Preferred Date: ${data.date.trim()}`,
    `Preferred Time: ${data.time.trim()}`,
    `Notes: ${data.message.trim() || 'None'}`,
  ];
  return `mailto:${SALON_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    bodyLines.join('\n')
  )}`;
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  const message = `Hello ${SALON_INFO.name}, I would like details and appointment availability for: ${serviceTitle}.`;
  return `https://wa.me/${SALON_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildContactWhatsAppUrl(data: ContactFormData): string {
  const topic = data.subject.trim() || 'General Enquiry';
  const message = [
    `Hello ${SALON_INFO.name},`,
    `Name: ${data.name.trim()}`,
    `Contact: ${data.contact.trim()}`,
    `Topic: ${topic}`,
    `Message: ${data.message.trim()}`,
  ].join('\n');
  return `https://wa.me/${SALON_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildContactMailtoUrl(data: ContactFormData): string {
  const topic = data.subject.trim() || 'Salon Enquiry';
  const subject = `${topic} — ${data.name.trim()}`;
  const body = `From: ${data.name.trim()}\nContact: ${data.contact.trim()}\n\n${data.message.trim()}`;
  return `mailto:${SALON_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
