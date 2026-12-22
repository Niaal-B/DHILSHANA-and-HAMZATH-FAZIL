// All invitation text lives here — edit this file to change the card.

export const MAP_URL = 'https://maps.app.goo.gl/9NLDtmAf6o39Tipm9?g_st=ic'

export const hero = {
  eyebrow: ['TOGETHER', 'WITH OUR FAMILIES'],
  bride: 'DHILSHANA',
  groom: 'HAMZATH FAZIL',
  joiner: 'and',
  inviteLines: ['WE JOYFULLY INVITE YOU TO', 'THE WEDDING RECEPTION', 'OF OUR BELOVED'],
  day: 'SUNDAY',
  dateNumber: '17',
  dateMonth: 'JANUARY',
  dateYear: '2027',
  timeLabel: 'AT',
  time: '5:00 PM',
  venueLabel: 'VENUE',
  venue: 'KOLAKKATTIL AUDITORIUM',
  addressLines: ['VENGARA, PARAPPANCHINA', 'GANDHIKKUNNU'],
  brushHero: '/brush-hero.jpg',
  brushSoft: '/brush-soft.jpg',
}

export const message = {
  bismillah: 'بسم الله الرحمن الرحيم',
  gratitude: ['WITH JOY AND GRATITUDE', 'TO ALMIGHTY GOD'],
  lines: [
    'We cordially invite your esteemed presence',
    'with family on the auspicious occasion',
    'of the wedding reception of',
  ],
  bride: 'Dhilshana',
  brideParents: 'D/O Thajudheen & Nusrath',
  groom: 'Hamzath Fazil',
  groomParents: 'S/O Muhammad Kutty & Suhara',
}

export const details = {
  day: 'Sunday',
  date: '17 January 2027',
  // Umm al-Qura calendar; local moon-sighting may differ by a day.
  hijri: "9 Sha'ban 1448",
  venueLabel: 'VENUE',
  venueName: 'Kolakkattil Auditorium',
  venueAddress: ['Vengara, Parappanchina,', 'Gandhikkunnu'],
  programmeLabel: 'WEDDING RECEPTION',
  programmeTime: '5.00 pm onwards',
}

// Google Calendar event (5:00 PM IST = 11:30 UTC; 3-hour block)
export const CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' + encodeURIComponent('Wedding Reception · Dhilshana & Hamzath Fazil') +
  '&dates=20270117T113000Z/20270117T143000Z' +
  '&location=' + encodeURIComponent('Kolakkattil Auditorium, Vengara, Parappanchina, Gandhikkunnu') +
  '&details=' + encodeURIComponent('Location: ' + MAP_URL)

// Countdown target: 17 Jan 2027, 5:00 PM India time
export const EVENT_START = new Date('2027-01-17T17:00:00+05:30')

// Background song (YouTube), starts from 0:42 when the guest opens the card
export const music = {
  youtubeId: 'jv1gTSRawck',
  startSeconds: 42,
}
