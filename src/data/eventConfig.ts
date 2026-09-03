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
  date: string; // ISO date string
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
  hostNames: LocalizedText;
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
  themeColors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  calendarTitle: string;
  calendarDescription: string;
}

export const eventConfig: EventConfig = {
  defaultLanguage: 'en',
  showCompliments: true,
  coupleNames: {
    groom: 'Ahmed Raza',
    bride: 'Fatima Khan',
  },
  hostNames: {
    en: 'Mr. & Mrs. Raza\n& Mr. & Mrs. Khan',
    ur: 'محترم رضا صاحب و محترمہ رضا بیگم\nاور محترم خان صاحب و محترمہ خان بیگم',
    roman_ur: 'Mr. & Mrs. Raza\naur Mr. & Mrs. Khan',
  },
  eventType: {
    en: 'Wedding Invitation',
    ur: 'شادی کی دعوت',
    roman_ur: 'Shadi ki Dawat',
  },
  ceremonies: [
    {
      id: 'mehndi',
      name: { en: 'Mehndi', ur: 'مہندی', roman_ur: 'Mehndi' },
      date: '2026-12-18T19:00:00',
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
      date: '2026-12-20T16:00:00',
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
      date: '2026-12-22T20:00:00',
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
  whatsappNumber: '923001234567',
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
    en: 'Assalamualaikum! I would love to confirm my presence at Ahmed & Fatima\'s wedding. Please share the details. JazakAllah!',
    ur: 'السلام علیکم! میں احمد اور فاطمہ کی شادی میں اپنی موجودگی کی تصدیق کرنا چاہتا ہوں۔ براہ کرم تفصیلات بتائیں۔ جزاک اللہ!',
    roman_ur: 'Assalamualaikum! Main Ahmed aur Fatima ki shadi mein apni maujoodgi ki tasdeeq karna chahta hoon. Bara-e-meharbani tafseelat batayein. JazakAllah!',
  },
  businessInquiryMessage: {
    en: 'Hi! I loved the digital invitation you made for Ahmed & Fatima. I would like one for my event. Can you share details?',
    ur: 'ہیلو! مجھے احمد اور فاطمہ کے لیے بنایا گیا ڈیجیٹل دعوت نامہ بہت پسند آیا۔ میں اپنے تقریب کے لیے ایک چاہتا ہوں۔ کیا آپ تفصیلات بتا سکتے ہیں؟',
    roman_ur: 'Hello! Mujhe Ahmed aur Fatima ke liye banaya gaya digital dawat nama bohat pasand aaya. Main apne taqreeb ke liye ek chahta hoon. Kya aap tafseelat bata sakte hain?',
  },
  businessName: 'Noor Invites',
  businessTagline: {
    en: 'Digital invitations crafted with elegance',
    ur: 'ڈیجیٹل دعوت نامے، دلکشی سے بنائے',
    roman_ur: 'Digital dawat name, dilkashi se banaye',
  },
  businessContact: '923001234567',
  themeColors: {
    primary: '#931d41',
    secondary: '#d18a1e',
    accent: '#db5474',
    background: '#2e0614',
  },
  calendarTitle: 'Ahmed & Fatima Wedding',
  calendarDescription: 'Join us to celebrate the wedding of Ahmed Raza & Fatima Khan',
};
