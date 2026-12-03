// ============================================================
// EVENT CONFIG — single source of truth for all invitation content.
// Edit this file to customize for any event (wedding, nikah,
// mehndi, birthday, etc.) without touching design/animation code.
// ============================================================

export type Lang = 'en' | 'ur' | 'roman_ur';

export interface LocalizedText {
  en: string;
  ur: string;
  roman_ur: string;
}

export interface Ceremony {
  id: string;
  name: LocalizedText;
  date: string; // ISO date WITH offset, e.g. 2026-12-20T16:00:00+05:00
  time: LocalizedText;
  venueName: LocalizedText;
  venueAddress: LocalizedText;
  mapsUrl: string;
  accentColor: 'maroon' | 'emerald' | 'blush' | 'gold';
  icon: 'rings' | 'henna' | 'moon' | 'cake' | 'star';
}

export interface EventConfig {
  defaultLanguage: Lang;
  showCompliments: boolean;
  coupleNames: {
    groom: string;
    bride: string;
  };
  coupleMonogram: string; // text inside the wax seal on the date card, e.g. 'A & F'
  brandMonogram: string; // top-left badge + closing card, e.g. 'N'
  primaryCeremonyId: string; // ceremony id used by date card, countdown & calendar
  eventType: LocalizedText;
  ceremonies: Ceremony[];
  hostFamilyNames: string[];
  whatsappNumber: string; // international format, no +
  bismillah: {
    arabic: string;
    translation: LocalizedText;
  };
  quranAyah: {
    arabic: string;
    translation: LocalizedText;
    reference: string;
  };
  dua: {
    arabic: string;
    translation: LocalizedText;
  };
  invitationWording: LocalizedText;
  rsvpMessage: LocalizedText;
  businessInquiryMessage: LocalizedText;
  businessName: string;
  businessTagline: LocalizedText;
  businessContact: string;
  calendarTitle: string;
  calendarDescription: string;
}

// ------------------------------------------------------------
// CLIENT DATA — type the couple's names ONCE, here.
// Messages, calendar text and the monogram are built from them.
// ------------------------------------------------------------
const COUPLE = {
  groom: 'Ahmed Raza',
  bride: 'Fatima Khan',
};
const BUSINESS_NAME = 'Maryam Invites';

const firstName = (full: string) => full.trim().split(/\s+/)[0];
const initial = (full: string) => full.trim().charAt(0).toUpperCase();
const GROOM_FIRST = firstName(COUPLE.groom);
const BRIDE_FIRST = firstName(COUPLE.bride);

/** Timezone the ceremonies happen in (used when showing dates). */
export const EVENT_TIMEZONE = 'Asia/Karachi';

export const eventConfig: EventConfig = {
  defaultLanguage: 'en',
  showCompliments: true,
  coupleNames: COUPLE,
  // Auto-built from the names above (A & F). Write a literal string to override.
  coupleMonogram: `${initial(COUPLE.groom)} & ${initial(COUPLE.bride)}`,
  // Your brand letter — stays the same for every client.
  brandMonogram: 'M',
  // Must match one ceremonies[].id below.
  primaryCeremonyId: 'nikah',
  eventType: {
    en: 'Wedding Invitation',
    ur: 'شادی کی دعوت',
    roman_ur: 'Shadi ki Dawat',
  },
  ceremonies: [
    {
      id: 'mehndi',
      name: { en: 'Mehndi', ur: 'مہندی', roman_ur: 'Mehndi' },
      date: '2026-12-18T19:00:00+05:00', // PKT
      time: {
        en: '7:00 PM onwards',
        ur: 'رات 7 بجے سے',
        roman_ur: 'Raat 7 baje se',
      },
      venueName: {
        en: 'Rose Garden Marquee',
        ur: 'روز گارڈن مارکی',
        roman_ur: 'Rose Garden Marquee',
      },
      venueAddress: {
        en: 'Gulberg III, Lahore',
        ur: 'گلبرگ 3، لاہور',
        roman_ur: 'Gulberg 3, Lahore',
      },
      mapsUrl: 'https://maps.google.com/?q=Gulberg+III+Lahore',
      accentColor: 'emerald',
      icon: 'henna',
    },
    {
      id: 'nikah',
      name: { en: 'Nikah', ur: 'نکاح', roman_ur: 'Nikah' },
      date: '2026-12-20T16:00:00+05:00', // PKT
      time: {
        en: '4:00 PM',
        ur: 'دوپہر 4 بجے',
        roman_ur: 'Dopehar 4 baje',
      },
      venueName: {
        en: 'Grand Crystal Hall',
        ur: 'گرینڈ کرسٹل ہال',
        roman_ur: 'Grand Crystal Hall',
      },
      venueAddress: {
        en: 'Main Boulevard, Lahore',
        ur: 'مین بلیوارڈ، لاہور',
        roman_ur: 'Main Boulevard, Lahore',
      },
      mapsUrl: 'https://maps.google.com/?q=Main+Boulevard+Lahore',
      accentColor: 'maroon',
      icon: 'rings',
    },
    {
      id: 'valima',
      name: { en: 'Valima', ur: 'ولیمہ', roman_ur: 'Valima' },
      date: '2026-12-22T20:00:00+05:00', // PKT
      time: {
        en: '8:00 PM',
        ur: 'رات 8 بجے',
        roman_ur: 'Raat 8 baje',
      },
      venueName: {
        en: 'Pearl Continental Hotel',
        ur: 'پرل کانٹینینٹل ہوٹل',
        roman_ur: 'Pearl Continental Hotel',
      },
      venueAddress: {
        en: 'Mall Road, Lahore',
        ur: 'مال روڈ، لاہور',
        roman_ur: 'Mall Road, Lahore',
      },
      mapsUrl: 'https://maps.google.com/?q=Pearl+Continental+Mall+Road+Lahore',
      accentColor: 'gold',
      icon: 'moon',
    },
  ],
  hostFamilyNames: [
    'The Raza Family',
    'The Khan Family',
  ],
  whatsappNumber: '923172428057',
  bismillah: {
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    translation: {
      en: 'In the name of Allah, the Most Gracious, the Most Merciful',
      ur: 'اللہ کے نام سے جو نہایت مہربان رحم والا ہے',
      roman_ur: 'Allah ke naam se jo nihayat meharban aur reham wala hai',
    },
  },
  quranAyah: {
    arabic: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    translation: {
      en: 'And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy.',
      ur: 'اور اس کی نشانیوں میں سے ایک یہ ہے کہ اس نے تمہارے لیے تمہاری ہی جنس سے جوڑے بنائے تاکہ تم ان کے پاس سکون پاؤ، اور تمہارے درمیان محبت اور رحمت رکھی',
      roman_ur: 'Aur uski nishaniyon mein se ek yeh hai ke usne tumhare liye tumhari hi jins se joray banaye takay tum un ke paas sukoon pao, aur tumhare darmiyan mohabbat aur rehmat rakhi',
    },
    reference: 'Surah Ar-Rum 30:21',
  },
  dua: {
    arabic: 'اللَّهُمَّ بَارِكْ لَهُمَا وَاجْمَعْ بَيْنَهُمَا فِي خَيْرٍ',
    translation: {
      en: 'O Allah, bless them both and unite them in goodness',
      ur: 'اے اللہ، ان دونوں کو برکت دے اور ان دونوں کو بھلائی میں جمع کر دے',
      roman_ur: 'Aye Allah, in dono ko barkat de aur in dono ko bhalai mein jama kar de',
    },
  },
  invitationWording: {
    en: 'request the honour of your presence as we celebrate the union of two souls, two families, and two hearts becoming one. Your blessings mean the world to us.',
    ur: 'آپ کی موجودگی کا اعزاز چاہتے ہیں جب ہم دو روحوں، دو خاندانوں، اور دو دلوں کے ایک ہونے کا جشن مناتے ہیں۔ آپ کی دعائیں ہمارے لیے سب کچھ ہیں۔',
    roman_ur: 'Aap ki maujoodgi ka izzaz chahte hain jab hum do rohon, do khandanon, aur do dilon ke ek hone ka jashn manate hain. Aap ki duayein hamare liye sab kuch hain.',
  },
  rsvpMessage: {
    en: `Assalamualaikum! I would love to confirm my presence at ${GROOM_FIRST} & ${BRIDE_FIRST}'s wedding. Please share the details. JazakAllah!`,
    ur: `السلام علیکم! میں ${GROOM_FIRST} اور ${BRIDE_FIRST} کی شادی میں اپنی موجودگی کی تصدیق کرنا چاہتا ہوں۔ براہ کرم تفصیلات بتائیں۔ جزاک اللہ!`,
    roman_ur: `Assalamualaikum! Main ${GROOM_FIRST} aur ${BRIDE_FIRST} ki shadi mein apni maujoodgi ki tasdeeq karna chahta hoon. Bara-e-meharbani tafseelat batayein. JazakAllah!`,
  },
  businessInquiryMessage: {
    en: `Hi! I saw a digital invitation made by ${BUSINESS_NAME} and I would like one for my event. Can you share details?`,
    ur: `ہیلو! میں نے ${BUSINESS_NAME} کا بنایا ہوا ڈیجیٹل دعوت نامہ دیکھا اور مجھے اپنی تقریب کے لیے ایک چاہیے۔ کیا آپ تفصیلات بتا سکتے ہیں؟`,
    roman_ur: `Hello! Maine ${BUSINESS_NAME} ka banaya hua digital dawat nama dekha aur mujhe apni taqreeb ke liye ek chahiye. Kya aap tafseelat bata sakte hain?`,
  },
  businessName: BUSINESS_NAME,
  businessTagline: {
    en: 'Digital invitations crafted with elegance',
    ur: 'ڈیجیٹل دعوت نامے، دلکشی سے بنائے',
    roman_ur: 'Digital dawat name, dilkashi se banaye',
  },
  businessContact: '923172428057',
  calendarTitle: `${GROOM_FIRST} & ${BRIDE_FIRST} Wedding`,
  calendarDescription: `Join us to celebrate the wedding of ${COUPLE.groom} & ${COUPLE.bride}`,
};

/** The ceremony shown on the date card, countdown and calendar button. */
export function getPrimaryCeremony(): Ceremony {
  const found = eventConfig.ceremonies.find((c) => c.id === eventConfig.primaryCeremonyId);
  if (!found && import.meta.env.DEV) {
    console.warn(
      `[eventConfig] primaryCeremonyId "${eventConfig.primaryCeremonyId}" does not match any ceremony id. Falling back to the first ceremony.`
    );
  }
  return found ?? eventConfig.ceremonies[0];
}
