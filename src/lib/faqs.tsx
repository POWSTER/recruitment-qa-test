import type { ReactNode } from 'react';

export interface Faq {
  question: string;
  answer: ReactNode;
}

export const faqs: Faq[] = [
  {
    question: 'I am under 18, can I still come?',
    answer: 'No, entry is only permitted for visitors aged 18 and over. That includes you, Erica.',
  },
  {
    question: 'What are the event times?',
    answer: 'The event starts at 18:00 and finishes at around 22:00.',
  },
  {
    question: 'Are there scary or shock effects at the event?',
    answer: (
      <>
        Yes, there are some thrilling moments. Think lifelike monsters from the series. But don&apos;t worry: it isn&apos;t
        all scary! There are plenty of places to relax for a while.
        <br />
        To bring Hawkins to life we use flashing lights and intense sound.{' '}
        <b>
          Please note: these effects may pose a risk to visitors with epilepsy or sensitivity to light and sound.
        </b>
      </>
    ),
  },
  {
    question: 'Can I get tickets in any other way?',
    answer:
      'No, tickets are only available through this website, unless stated otherwise via official NetflixNL channels or partners. Tickets are not available through TicketSwap and may not be resold.',
  },
  {
    question: 'Where is the Stranger Things Clubhouse?',
    answer:
      "We will share the exact location later, but the event will take place in Amsterdam, near Westerpark. Don't worry, it isn't in the Upside Down.",
  },
  {
    question: 'I have signed up, when will I find out if I have won?',
    answer: (
      <>
        Winners will be notified by email <b>before 15 November 2025</b>. We use the email address you provided when
        you signed up. You have two days to claim your tickets. If you do not respond in time, the prize goes to
        someone else.
      </>
    ),
  },
  {
    question: 'I heard I won, when will I receive my tickets?',
    answer:
      'Tickets with a QR code are sent a few days before the event, so keep a close eye on your inbox! Won but received nothing? Check your spam folder.',
  },
  {
    question: 'How many tickets can I win?',
    answer: 'You can win a maximum of 2 tickets.',
  },
  {
    question: 'The Stranger Things Clubhouse is sold out / closed, will more tickets become available?',
    answer: (
      <>
        Probably not. But keep an eye on our Instagram{' '}
        <a href="https://www.instagram.com/netflixnl/" target="_blank" rel="noopener noreferrer">
          @NetflixNL
        </a>{' '}
        for any last-minute tickets!
      </>
    ),
  },
  {
    question: 'Will the cast of Stranger Things be at the event?',
    answer: 'No.',
  },
  {
    question: 'Do you have more information about the accessibility of the event?',
    answer:
      'Everyone is welcome and the venue is wheelchair accessible. Do you have specific needs or need assistance (for example a guide or a special seat)? Please contact the event organisers so we can make your visit as comfortable as possible. [Contact address: placeholder]',
  },
];
