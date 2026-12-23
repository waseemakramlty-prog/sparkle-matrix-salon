import test from 'node:test';
import assert from 'node:assert/strict';
import { GALLERY_ITEMS, SERVICES } from '../data/salonData';
import {
  buildBookingMailtoUrl,
  buildBookingWhatsAppUrl,
  buildServiceWhatsAppUrl,
  filterGallery,
  filterServices,
  stepLightboxIndex,
  validateBookingInput,
  validateContactInput,
} from './salon';

test('filterServices returns exact counts across all categories', () => {
  assert.equal(filterServices(SERVICES, 'all').length, 22);
  assert.equal(filterServices(SERVICES, 'hair').length, 7);
  assert.equal(filterServices(SERVICES, 'makeup').length, 5);
  assert.equal(filterServices(SERVICES, 'skin').length, 6);
  assert.equal(filterServices(SERVICES, 'nail').length, 4);
});

test('filterGallery filters editorial photos cleanly by category', () => {
  assert.equal(filterGallery(GALLERY_ITEMS, 'all').length, 6);
  assert.equal(filterGallery(GALLERY_ITEMS, 'hair').length, 2);
  assert.equal(filterGallery(GALLERY_ITEMS, 'bridal').length, 1);
  assert.equal(filterGallery(GALLERY_ITEMS, 'interior').length, 1);
});

test('stepLightboxIndex wraps forward and backward safely', () => {
  assert.equal(stepLightboxIndex(0, -1, 6), 5);
  assert.equal(stepLightboxIndex(5, 1, 6), 0);
  assert.equal(stepLightboxIndex(2, 1, 6), 3);
  assert.equal(stepLightboxIndex(0, 1, 0), 0);
});

test('validateBookingInput enforces required fields and phone length', () => {
  assert.equal(
    validateBookingInput({
      name: '',
      phone: '9456296100',
      service: 'Bridal Makeup',
      date: '2026-12-25',
      time: '11:00 AM',
      message: '',
    }).valid,
    false
  );

  assert.equal(
    validateBookingInput({
      name: 'Aarav Sharma',
      phone: '12345',
      service: 'Hair Spa',
      date: '2026-12-25',
      time: '04:00 PM',
      message: '',
    }).valid,
    false
  );

  assert.equal(
    validateBookingInput({
      name: 'Ananya Verma',
      phone: '+91 98765 43210',
      service: 'Bridal Makeup',
      date: '2026-12-28',
      time: '10:00 AM',
      message: 'Evening ceremony',
    }).valid,
    true
  );
});

test('validateContactInput requires name, contact, and meaningful message', () => {
  assert.equal(
    validateContactInput({ name: 'Riya', contact: '', subject: '', message: 'Hello there' }).valid,
    false
  );
  assert.equal(
    validateContactInput({ name: 'Riya', contact: 'riya@example.com', subject: '', message: 'Hi' }).valid,
    false
  );
  assert.equal(
    validateContactInput({
      name: 'Riya',
      contact: '+91 98765 43210',
      subject: 'Keratin',
      message: 'Would like to know availability this weekend.',
    }).valid,
    true
  );
});

test('WhatsApp and mailto builders encode salon contact and booking details', () => {
  const url = buildBookingWhatsAppUrl({
    name: 'Meera Kapoor',
    phone: '+91 98111 22334',
    service: 'Keratin Treatments',
    date: '2026-12-29',
    time: '02:30 PM',
    message: 'Medium length hair',
  });
  assert.ok(url.startsWith('https://wa.me/919456296100?text='));
  assert.ok(url.includes(encodeURIComponent('Keratin Treatments')));
  assert.ok(url.includes(encodeURIComponent('Meera Kapoor')));

  const mailUrl = buildBookingMailtoUrl({
    name: 'Meera Kapoor',
    phone: '+91 98111 22334',
    service: 'Keratin Treatments',
    date: '2026-12-29',
    time: '02:30 PM',
    message: '',
  });
  assert.ok(mailUrl.startsWith('mailto:info@sparklesalon.in?subject='));

  const serviceUrl = buildServiceWhatsAppUrl('Bridal Makeup');
  assert.ok(serviceUrl.includes(encodeURIComponent('Bridal Makeup')));
});
