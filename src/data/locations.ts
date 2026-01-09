export interface Ritual {
  id: string;
  title: string;
  arabicTitle: string;
  description: string;
  steps: string[];
  duas: {
    arabic: string;
    transliteration: string;
    translation: string;
  }[];
  reference: string;
  stepCount: number;
}

export interface HistoricalEvent {
  id: string;
  title: string;
  period: string;
  description: string;
  significance: string;
  relatedProphets: string[];
  quranicReferences: string[];
}

export interface Location {
  id: string;
  name: string;
  arabicName: string;
  category: "miqat" | "makkah" | "makkah-historical" | "hajj-specific" | "madinah" | "madinah-historical";
  coordinates: {
    lat: number;
    lng: number;
  };
  description: string;
  significance: string;
  rituals: Ritual[];
  history: HistoricalEvent[];
  relatedProphets: string[];
  images: string[];
  tips: string[];
}

export const locations: Location[] = [
  // MAKKAH - MASJID AL-HARAM LOCATIONS
  {
    id: "kaaba",
    name: "The Kaaba",
    arabicName: "الكعبة المشرفة",
    category: "makkah",
    coordinates: { lat: 21.4225, lng: 39.8262 },
    description: "The sacred cube-shaped building at the center of Masjid al-Haram, the House of Allah",
    significance: "The Kaaba is the Qibla (direction of prayer) for Muslims worldwide and the focal point of Hajj and Umrah. It was first built by Prophet Adam and later rebuilt by Prophets Ibrahim and Ismail.",
    relatedProphets: ["adam", "ibrahim", "ismail", "muhammad"],
    rituals: [
      {
        id: "tawaf",
        title: "Tawaf",
        arabicTitle: "الطواف",
        description: "Circling the Kaaba seven times counterclockwise",
        stepCount: 7,
        steps: [
          "Begin at the Black Stone (Hajar al-Aswad) corner",
          "Raise your hands and say 'Bismillahi Allahu Akbar'",
          "If possible, kiss or touch the Black Stone; if not, point to it",
          "Keep the Kaaba on your left side",
          "Walk counterclockwise for seven complete circuits",
          "Men should perform Idtiba (uncovering right shoulder) during Tawaf al-Qudum",
          "Men should perform Raml (brisk walking) in first three circuits of Tawaf al-Qudum",
          "Recite Talbiyah and make personal duas during Tawaf",
          "Touch the Yemeni Corner (Rukn Yamani) if possible without crowding",
          "Complete all seven circuits",
        ],
        duas: [
          {
            arabic: "بِسْمِ اللهِ وَاللهُ أَكْبَرُ",
            transliteration: "Bismillahi Allahu Akbar",
            translation: "In the name of Allah, Allah is the Greatest",
          },
          {
            arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
            transliteration: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan waqina adhaban-nar",
            translation: "Our Lord, give us good in this world and good in the Hereafter, and save us from the punishment of the Fire",
          },
        ],
        reference: "The Prophet (ﷺ) performed Tawaf and taught its manner. (Sahih Muslim)",
      },
    ],
    history: [
      {
        id: "kaaba-built-adam",
        title: "First Construction by Prophet Adam",
        period: "Beginning of Humanity",
        description: "According to Islamic tradition, the first structure of the Kaaba was built by Prophet Adam (AS) as the first house of worship on Earth.",
        significance: "Established the sanctity of this location from the beginning of human existence",
        relatedProphets: ["adam"],
        quranicReferences: ["Surah Al-Imran (3:96)"],
      },
      {
        id: "kaaba-rebuilt-ibrahim",
        title: "Reconstruction by Ibrahim and Ismail",
        period: "Approximately 2000 BCE",
        description: "Prophet Ibrahim and his son Ismail rebuilt the Kaaba on its original foundations. While building, Ibrahim stood on a stone (Maqam Ibrahim) which miraculously preserved his footprints.",
        significance: "Established the rituals of Hajj and renewed the place of monotheistic worship",
        relatedProphets: ["ibrahim", "ismail"],
        quranicReferences: ["Surah Al-Baqarah (2:127)", "Surah Al-Hajj (22:26-29)"],
      },
      {
        id: "kaaba-conquest-makkah",
        title: "Conquest of Makkah and Purification",
        period: "630 CE",
        description: "Prophet Muhammad (ﷺ) entered Makkah victoriously and purified the Kaaba from 360 idols, restoring it as a house for the worship of Allah alone.",
        significance: "Restored the Kaaba to its original purpose as decreed by Prophet Ibrahim",
        relatedProphets: ["muhammad"],
        quranicReferences: ["Surah Al-Fath (48:27)"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1704104501136-8f35402af395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMG1lY2NhJTIwZ29sZGVuJTIwaG91cnxlbnwxfHx8fDE3NjE0NzY2NTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Tawaf is always performed counterclockwise",
      "Stay focused on your worship and avoid unnecessary talking",
      "If interrupted, you can resume from where you left off",
      "Wheelchair users can perform Tawaf at the upper levels",
    ],
  },
  {
    id: "hajar-aswad",
    name: "The Black Stone",
    arabicName: "الحجر الأسود",
    category: "makkah",
    coordinates: { lat: 21.4225, lng: 39.8262 },
    description: "The sacred black stone set in the eastern corner of the Kaaba",
    significance: "The starting and ending point of Tawaf. The Prophet (ﷺ) kissed it, establishing it as a Sunnah.",
    relatedProphets: ["adam", "ibrahim", "muhammad"],
    rituals: [
      {
        id: "istilam",
        title: "Istilam - Greeting the Black Stone",
        arabicTitle: "الاستلام",
        description: "Touching, kissing, or pointing to the Black Stone",
        stepCount: 1,
        steps: [
          "Approach the Black Stone if the crowd allows",
          "If able, kiss the stone as the Prophet (ﷺ) did",
          "If crowded, touch it with your right hand and kiss your hand",
          "If unable to reach, point to it with your right hand from a distance",
          "Say 'Bismillahi Allahu Akbar'",
        ],
        duas: [
          {
            arabic: "بِسْمِ اللهِ وَاللهُ أَكْبَرُ",
            transliteration: "Bismillahi Allahu Akbar",
            translation: "In the name of Allah, Allah is the Greatest",
          },
        ],
        reference: "The Prophet (ﷺ) kissed the Black Stone. (Sahih Bukhari)",
      },
    ],
    history: [
      {
        id: "black-stone-origins",
        title: "Origins of the Black Stone",
        period: "Ancient Times",
        description: "According to hadith, the Black Stone descended from Paradise, whiter than milk. It turned black due to the sins of the children of Adam.",
        significance: "A blessed stone from Paradise that marks the beginning of Tawaf",
        relatedProphets: ["adam"],
        quranicReferences: [],
      },
      {
        id: "black-stone-ibrahim",
        title: "Placed by Prophet Ibrahim",
        period: "Approximately 2000 BCE",
        description: "When Ibrahim and Ismail were rebuilding the Kaaba, the Black Stone was placed in the eastern corner by Ibrahim as instructed.",
        significance: "Marks the starting point of Tawaf",
        relatedProphets: ["ibrahim", "ismail"],
        quranicReferences: [],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1736240624842-c13db7ba4275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMG1lY2NhJTIwcGlsZ3JpbWFnZXxlbnwxfHx8fDE3NjE0MDgwNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Do not harm others trying to kiss or touch the stone",
      "Pointing from a distance has the same reward",
      "The stone itself has no power - it is a practice of the Sunnah",
      "Best time to approach is during less crowded hours",
    ],
  },
  {
    id: "maqam-ibrahim",
    name: "Maqam Ibrahim",
    arabicName: "مقام إبراهيم",
    category: "makkah",
    coordinates: { lat: 21.4225, lng: 39.8263 },
    description: "The Station of Ibrahim - the stone on which Prophet Ibrahim stood while building the Kaaba",
    significance: "Contains the miraculously preserved footprints of Prophet Ibrahim. A place to pray two rakahs after Tawaf.",
    relatedProphets: ["ibrahim"],
    rituals: [
      {
        id: "salat-tawaf",
        title: "Two Rakahs After Tawaf",
        arabicTitle: "صلاة ركعتين بعد الطواف",
        description: "Praying two units of prayer behind Maqam Ibrahim after completing Tawaf",
        stepCount: 2,
        steps: [
          "After completing Tawaf, proceed towards Maqam Ibrahim",
          "Pray two rakahs behind the Maqam (or anywhere if crowded)",
          "Recite Surah Al-Kafirun in the first rakah",
          "Recite Surah Al-Ikhlas in the second rakah",
          "Make dua after completing the prayer",
        ],
        duas: [
          {
            arabic: "وَاتَّخِذُوا مِن مَّقَامِ إِبْرَاهِيمَ مُصَلًّى",
            transliteration: "Wattakhidhu min maqami Ibrahima musalla",
            translation: "And take the station of Ibrahim as a place of prayer",
          },
        ],
        reference: "Quran 2:125 - 'And take the station of Ibrahim as a place of prayer'",
      },
    ],
    history: [
      {
        id: "maqam-footprints",
        title: "The Miraculous Footprints",
        period: "Approximately 2000 BCE",
        description: "While Prophet Ibrahim was building the Kaaba with his son Ismail, he stood on this stone. The solid stone softened miraculously, preserving his footprints as a sign for believers.",
        significance: "A physical miracle and reminder of Prophet Ibrahim's legacy",
        relatedProphets: ["ibrahim", "ismail"],
        quranicReferences: ["Surah Al-Baqarah (2:125)"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1704104501136-8f35402af395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMG1lY2NhJTIwZ29sZGVuJTIwaG91cnxlbnwxfHx8fDE3NjE0NzY2NTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "If crowded, you can pray these two rakahs anywhere in the Haram",
      "The prayer is a sunnah, not obligatory",
      "Try to pray as close as possible to the Maqam",
    ],
  },
  {
    id: "safa-marwa",
    name: "Safa and Marwa",
    arabicName: "الصفا والمروة",
    category: "makkah",
    coordinates: { lat: 21.4226, lng: 39.8269 },
    description: "Two small hills connected by a corridor where Sa'i (ritual walking) is performed",
    significance: "Commemorates Siti Hajar's search for water for her infant son Ismail, leading to the miracle of Zamzam.",
    relatedProphets: ["ibrahim", "ismail"],
    rituals: [
      {
        id: "sai",
        title: "Sa'i - Walking Between Safa and Marwa",
        arabicTitle: "السعي",
        description: "Walking seven times between the hills of Safa and Marwa",
        stepCount: 7,
        steps: [
          "After Tawaf and prayer, proceed to Safa hill",
          "Climb Safa and face the Kaaba",
          "Raise your hands and make dua",
          "Walk towards Marwa at a normal pace",
          "Men should run briskly between the green lights (Raml)",
          "Women walk at normal pace throughout",
          "Upon reaching Marwa, climb it and face the Kaaba",
          "Raise hands and make dua",
          "This counts as one lap - repeat seven times total",
          "End at Marwa hill",
        ],
        duas: [
          {
            arabic: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ",
            transliteration: "Inna as-Safa wal-Marwata min sha'a'irillah",
            translation: "Indeed, Safa and Marwa are among the symbols of Allah",
          },
          {
            arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
            transliteration: "La ilaha illallahu wahdahu la sharika lahu, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir",
            translation: "There is no god but Allah alone, with no partner. To Him belongs the dominion, to Him belongs all praise, and He has power over everything",
          },
        ],
        reference: "Siti Hajar ran between these hills seeking help, and this became part of the rituals. (Sahih Bukhari)",
      },
    ],
    history: [
      {
        id: "hajar-search",
        title: "Siti Hajar's Search for Water",
        period: "Approximately 1900 BCE",
        description: "When Prophet Ibrahim left Siti Hajar and baby Ismail in the barren valley, Siti Hajar ran between Safa and Marwa seven times searching for water or help. Allah caused the spring of Zamzam to gush forth at Ismail's feet.",
        significance: "This act of trust in Allah became an eternal ritual of Hajj and Umrah",
        relatedProphets: ["ibrahim", "ismail"],
        quranicReferences: ["Surah Al-Baqarah (2:158)"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1678722432477-66fd1d61bb03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNqaWQlMjBuYWJhd2l8ZW58MXx8fHwxNzYxNDY1MzQ2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Safa to Marwa counts as one lap",
      "Marwa to Safa counts as the second lap",
      "Men should jog between green lights only",
      "Wheelchairs can be used - the same reward applies",
    ],
  },
  {
    id: "zamzam",
    name: "Zamzam Well",
    arabicName: "بئر زمزم",
    category: "makkah",
    coordinates: { lat: 21.4225, lng: 39.8262 },
    description: "The sacred well of Zamzam within Masjid al-Haram",
    significance: "The miraculous spring that gushed forth for baby Ismail, blessed by the Prophet (ﷺ)",
    relatedProphets: ["ibrahim", "ismail", "muhammad"],
    rituals: [
      {
        id: "drinking-zamzam",
        title: "Drinking Zamzam Water",
        arabicTitle: "شرب ماء زمزم",
        description: "The recommended manner of drinking the blessed Zamzam water",
        stepCount: 1,
        steps: [
          "Say 'Bismillah' before drinking",
          "Drink while standing (as per the Sunnah at Zamzam)",
          "Drink in three breaths, pausing between sips",
          "Drink your fill",
          "Make dua while drinking, as duas are accepted",
          "Pour some on your head if desired",
        ],
        duas: [
          {
            arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ",
            transliteration: "Allahumma inni as'aluka 'ilman nafi'an wa rizqan wasi'an wa shifa'an min kulli da'",
            translation: "O Allah, I ask You for beneficial knowledge, abundant provision, and healing from every disease",
          },
        ],
        reference: "The Prophet (ﷺ) said: 'The water of Zamzam is for whatever it is drunk for.' (Ibn Majah)",
      },
    ],
    history: [
      {
        id: "zamzam-miracle",
        title: "The Miracle of Zamzam",
        period: "Approximately 1900 BCE",
        description: "When baby Ismail was thirsty in the barren desert, the angel Jibreel struck the ground at his feet, causing the blessed spring of Zamzam to gush forth. It has flowed continuously for nearly 4000 years.",
        significance: "A miracle and blessing from Allah, providing water in a barren land",
        relatedProphets: ["ismail"],
        quranicReferences: [],
      },
      {
        id: "zamzam-abdulmuttalib",
        title: "Rediscovery by Abdul-Muttalib",
        period: "Approximately 550 CE",
        description: "The well was buried and lost for centuries. Abdul-Muttalib, grandfather of Prophet Muhammad (ﷺ), was shown its location in a dream and rediscovered it.",
        significance: "Allah preserved this blessed well for the Prophet's era",
        relatedProphets: ["muhammad"],
        quranicReferences: [],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1736240624842-c13db7ba4275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMG1lY2NhJTIwcGlsZ3JpbWFnZXxlbnwxfHx8fDE3NjE0MDgwNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Zamzam water is available throughout the Haram",
      "Make dua while drinking - it is a special time for acceptance",
      "You can take Zamzam water home as gifts",
      "Drink your fill as the Prophet (ﷺ) taught",
    ],
  },
  // MAKKAH HISTORICAL SITES
  {
    id: "hira",
    name: "Cave of Hira (Jabal al-Nour)",
    arabicName: "غار حراء - جبل النور",
    category: "makkah-historical",
    coordinates: { lat: 21.4577, lng: 39.8573 },
    description: "The cave on Mount Hira where Prophet Muhammad (ﷺ) received the first revelation",
    significance: "The birthplace of Islam - where Jibreel first appeared to the Prophet with verses of the Quran",
    relatedProphets: ["muhammad"],
    rituals: [],
    history: [
      {
        id: "first-revelation",
        title: "The First Revelation",
        period: "610 CE (Month of Ramadan)",
        description: "Prophet Muhammad (ﷺ) was meditating in this cave when angel Jibreel appeared and commanded him to 'Read!' These were the first verses revealed: 'Read in the name of your Lord who created...' (Quran 96:1-5)",
        significance: "The beginning of the final revelation to mankind - the Quran",
        relatedProphets: ["muhammad"],
        quranicReferences: ["Surah Al-Alaq (96:1-5)"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGRlc2VydHxlbnwxfHx8fDE3NjE0NjUzNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "The climb is steep - takes 1-2 hours",
      "Visiting is permissible but praying specifically for the cave is not from the Sunnah",
      "Best time is early morning before sunrise",
      "Bring water and wear comfortable shoes",
    ],
  },
  {
    id: "thawr",
    name: "Cave of Thawr",
    arabicName: "غار ثور",
    category: "makkah-historical",
    coordinates: { lat: 21.3719, lng: 39.8219 },
    description: "The cave where Prophet Muhammad (ﷺ) and Abu Bakr hid during their migration to Madinah",
    significance: "Protected by Allah during the Hijrah - the spider's web and dove's nest at the entrance",
    relatedProphets: ["muhammad"],
    rituals: [],
    history: [
      {
        id: "hijrah-hiding",
        title: "The Hijrah and Divine Protection",
        period: "622 CE",
        description: "During the migration to Madinah, Prophet Muhammad (ﷺ) and Abu Bakr hid in this cave for three days while the Quraysh searched for them. Allah protected them - a spider spun a web and a dove nested at the entrance, making it appear uninhabited. Abu Bakr said, 'If one of them looks down, he will see us,' but the Prophet reassured him: 'What do you think of two with whom Allah is the third?'",
        significance: "Demonstrates Allah's protection and the beginning of the Islamic calendar (Hijri)",
        relatedProphets: ["muhammad"],
        quranicReferences: ["Surah At-Tawbah (9:40)"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGRlc2VydHxlbnwxfHx8fDE3NjE0NjUzNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "South of Makkah, opposite direction from Cave Hira",
      "Similar steep climb",
      "Visit during cooler hours",
      "Reflect on the Hijrah and Allah's protection",
    ],
  },
  // MADINAH LOCATIONS
  {
    id: "masjid-nabawi",
    name: "Masjid an-Nabawi",
    arabicName: "المسجد النبوي",
    category: "madinah",
    coordinates: { lat: 24.4672, lng: 39.6111 },
    description: "The Prophet's Mosque in Madinah, second holiest mosque in Islam",
    significance: "Built by Prophet Muhammad (ﷺ), contains his tomb and the Rawdah. A prayer here is worth 1000 prayers elsewhere.",
    relatedProphets: ["muhammad"],
    rituals: [
      {
        id: "visit-rawdah",
        title: "Visiting the Rawdah",
        arabicTitle: "زيارة الروضة",
        description: "Praying in the blessed garden between the Prophet's house and minbar",
        stepCount: 1,
        steps: [
          "Enter Masjid an-Nabawi with the right foot",
          "Pray Tahiyyat al-Masjid (2 rakahs greeting the mosque)",
          "If able, proceed to the Rawdah (marked by green carpet)",
          "Pray two rakahs of nafl in the Rawdah if possible",
          "Make dua and ask Allah for His mercy",
          "Give salams to the Prophet (ﷺ) at his tomb",
        ],
        duas: [
          {
            arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
            transliteration: "Allahumma iftah li abwaba rahmatik",
            translation: "O Allah, open for me the doors of Your mercy",
          },
        ],
        reference: "The Prophet (ﷺ) said: 'The area between my house and my minbar is one of the gardens of Paradise.' (Sahih Bukhari)",
      },
      {
        id: "salam-prophet",
        title: "Giving Salams to the Prophet",
        arabicTitle: "السلام على النبي",
        description: "The proper manner of greeting the Prophet at his tomb",
        stepCount: 1,
        steps: [
          "Stand facing the Prophet's tomb with respect",
          "Say: As-salamu alayka ya Rasulallah",
          "Move slightly to the right to face Abu Bakr's grave",
          "Say: As-salamu alayka ya Abu Bakr",
          "Move slightly more to face Umar's grave",
          "Say: As-salamu alayka ya Umar",
          "Make dua for yourself and others",
        ],
        duas: [
          {
            arabic: "السَّلاَمُ عَلَيْكَ يَا رَسُولَ اللهِ",
            transliteration: "As-salamu alayka ya Rasulallah",
            translation: "Peace be upon you, O Messenger of Allah",
          },
        ],
        reference: "It is sunnah to send salams to the Prophet when visiting Madinah. (Abu Dawud)",
      },
    ],
    history: [
      {
        id: "masjid-built",
        title: "Construction by the Prophet",
        period: "622 CE",
        description: "Upon arriving in Madinah after the Hijrah, Prophet Muhammad (ﷺ) and the Companions built this mosque with their own hands using simple materials - palm trunks and mud bricks.",
        significance: "First mosque built by the Prophet, center of the first Islamic state",
        relatedProphets: ["muhammad"],
        quranicReferences: [],
      },
      {
        id: "prophet-buried",
        title: "Burial of the Prophet",
        period: "632 CE",
        description: "The Prophet (ﷺ) passed away in the room of his wife Aisha, adjacent to the mosque. He was buried in the same spot where he died, as per his instruction.",
        significance: "The most honored spot on Earth after the Kaaba",
        relatedProphets: ["muhammad"],
        quranicReferences: [],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1646931826929-97e6951f150f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNqaWQlMjBuYWJhd2klMjBtZWRpbmF8ZW58MXx8fHwxNzYxNDc2NjYxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Women have specific times to visit the Rawdah - check the schedule",
      "Be patient and respectful of the crowd",
      "A prayer here equals 1000 prayers elsewhere (except Masjid al-Haram)",
      "The Rawdah is crowded - any prayer in the mosque has great reward",
    ],
  },
  {
    id: "quba",
    name: "Quba Mosque",
    arabicName: "مسجد قباء",
    category: "madinah-historical",
    coordinates: { lat: 24.4398, lng: 39.6174 },
    description: "The first mosque built in Islam",
    significance: "Built by Prophet Muhammad (ﷺ) upon arrival in Madinah. Praying here equals the reward of one Umrah.",
    relatedProphets: ["muhammad"],
    rituals: [
      {
        id: "prayer-quba",
        title: "Prayer at Quba Mosque",
        arabicTitle: "الصلاة في مسجد قباء",
        description: "Praying two rakahs at Quba Mosque",
        stepCount: 1,
        steps: [
          "Make intention to visit Quba Mosque",
          "Perform ablution (wudu) if needed",
          "Pray at least two rakahs in the mosque",
          "Make dua for acceptance",
        ],
        duas: [],
        reference: "The Prophet (ﷺ) said: 'Whoever purifies himself at home then comes to Masjid Quba and prays, he will have a reward like that of an Umrah.' (Ibn Majah)",
      },
    ],
    history: [
      {
        id: "first-mosque",
        title: "First Mosque in Islam",
        period: "622 CE",
        description: "When Prophet Muhammad (ﷺ) migrated from Makkah to Madinah, he stopped at Quba and stayed for several days. During this time, he and the Companions laid the foundation of this mosque - the first mosque in Islam.",
        significance: "The foundation of Islamic worship in the new Muslim community",
        relatedProphets: ["muhammad"],
        quranicReferences: ["Surah At-Tawbah (9:108)"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1678722432477-66fd1d61bb03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNqaWQlMjBuYWJhd2l8ZW58MXx8fHwxNzYxNDY1MzQ2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Located about 6 km from Masjid an-Nabawi",
      "The Prophet used to visit every Saturday",
      "Perform wudu at home for the full reward",
      "Visit in the morning for a peaceful experience",
    ],
  },
  {
    id: "uhud",
    name: "Mount Uhud",
    arabicName: "جبل أُحُد",
    category: "madinah-historical",
    coordinates: { lat: 24.4844, lng: 39.6194 },
    description: "The mountain site of the Battle of Uhud",
    significance: "Location of a major battle where 70 Companions were martyred. The Prophet said, 'Uhud is a mountain that loves us and we love it.'",
    relatedProphets: ["muhammad"],
    rituals: [],
    history: [
      {
        id: "battle-uhud",
        title: "The Battle of Uhud",
        period: "625 CE (3 AH)",
        description: "The second major battle between Muslims and the Quraysh. Despite initial success, some archers disobeyed orders, leading to a difficult test. The Prophet (ﷺ) was injured, and his uncle Hamza and 70 Companions were martyred. The Companions are buried at the foot of the mountain.",
        significance: "A test and lesson in obedience and trust in Allah",
        relatedProphets: ["muhammad"],
        quranicReferences: ["Surah Al-Imran (3:121-180)"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGRlc2VydHxlbnwxfHx8fDE3NjE0NjUzNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Visit to remember the sacrifices of the Companions",
      "Make dua for the martyrs",
      "Reflect on the lessons from the battle",
      "Do not pray specifically at the graves - general dua is permissible",
    ],
  },
  // HAJJ-SPECIFIC LOCATIONS
  {
    id: "arafat",
    name: "Mount Arafat",
    arabicName: "جبل عرفات",
    category: "hajj-specific",
    coordinates: { lat: 21.3547, lng: 39.9836 },
    description: "The pinnacle of Hajj where pilgrims gather on the 9th of Dhul Hijjah",
    significance: "Standing at Arafat is the essence of Hajj. The Prophet ﷺ delivered his Farewell Sermon here.",
    relatedProphets: ["muhammad"],
    rituals: [
      {
        id: "wuquf-arafat",
        title: "Standing at Arafat",
        arabicTitle: "الوقوف بعرفة",
        description: "Standing in supplication from noon until sunset on the 9th of Dhul Hijjah",
        stepCount: 1,
        steps: [
          "Arrive at Arafat after Fajr on 9th Dhul Hijjah",
          "Stay within the boundaries of Arafat",
          "Engage in dua, dhikr, and seeking forgiveness",
          "Remain until after sunset",
        ],
        duas: [
          {
            arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
            transliteration: "La ilaha illallahu wahdahu la sharika lah",
            translation: "There is no god but Allah alone, with no partner",
          },
        ],
        reference: "The Prophet ﷺ said: 'Hajj is Arafat.' (Tirmidhi)",
      },
    ],
    history: [
      {
        id: "farewell-sermon",
        title: "The Farewell Sermon",
        period: "632 CE (10 AH)",
        description: "Prophet Muhammad ﷺ delivered his final sermon to over 100,000 Muslims during his last Hajj.",
        significance: "Established fundamental principles of Islam and human rights",
        relatedProphets: ["muhammad"],
        quranicReferences: [],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1640262653878-900feba1e865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBcmFmYXQlMjBtb3VudGFpbiUyMHBpbGdyaW1zJTIwSGFqanxlbnwxfHx8fDE3NjI1MzUxMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "The most important day of Hajj",
      "Bring water and stay hydrated",
      "Focus on sincere dua and repentance",
      "Stay until after sunset as required",
    ],
  },
  {
    id: "mina",
    name: "Mina",
    arabicName: "منى",
    category: "hajj-specific",
    coordinates: { lat: 21.4127, lng: 39.8926 },
    description: "The tent city where pilgrims spend days during Hajj",
    significance: "Site of the Jamarat (stoning pillars) and where sacrifices are performed during Eid al-Adha.",
    relatedProphets: ["ibrahim", "muhammad"],
    rituals: [
      {
        id: "rami-jamarat",
        title: "Stoning the Jamarat",
        arabicTitle: "رمي الجمرات",
        description: "Throwing pebbles at the three pillars representing Satan",
        stepCount: 3,
        steps: [
          "Collect 49 or 70 small pebbles",
          "Stone Jamarat al-Aqaba on 10th Dhul Hijjah (7 pebbles)",
          "Stone all three Jamarat on 11th, 12th (and 13th if staying) - 21 pebbles each day",
          "Say 'Bismillah, Allahu Akbar' with each throw",
        ],
        duas: [
          {
            arabic: "بِسْمِ اللهِ وَاللهُ أَكْبَرُ",
            transliteration: "Bismillahi Allahu Akbar",
            translation: "In the name of Allah, Allah is the Greatest",
          },
        ],
        reference: "Following the Sunnah of Prophet Ibrahim and Prophet Muhammad ﷺ",
      },
    ],
    history: [
      {
        id: "ibrahim-test",
        title: "Prophet Ibrahim's Test",
        period: "Approximately 2000 BCE",
        description: "Satan tried to dissuade Prophet Ibrahim from sacrificing his son. Ibrahim threw stones at Satan, establishing this ritual.",
        significance: "Symbolizes rejection of Satan and obedience to Allah",
        relatedProphets: ["ibrahim", "ismail"],
        quranicReferences: ["Surah As-Saffat (37:102-107)"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1577276896096-7e42a2dbdda7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxNaW5hJTIwdGVudHMlMjBwaWxncmltYWdlfGVufDF8fHx8MTc2MjUzNDc2NXww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Stay in your designated tent",
      "Stoning times: after sunrise, not at night",
      "Can delegate stoning if unable",
      "Bring comfortable shoes for walking",
    ],
  },
  {
    id: "muzdalifah",
    name: "Muzdalifah",
    arabicName: "مزدلفة",
    category: "hajj-specific",
    coordinates: { lat: 21.3887, lng: 39.9267 },
    description: "Open plain between Arafat and Mina where pilgrims spend the night",
    significance: "A night of worship under the stars, collecting pebbles for the Jamarat.",
    relatedProphets: ["muhammad"],
    rituals: [
      {
        id: "stay-muzdalifah",
        title: "Staying at Muzdalifah",
        arabicTitle: "المبيت بمزدلفة",
        description: "Spending the night in worship after leaving Arafat",
        stepCount: 1,
        steps: [
          "Arrive after sunset from Arafat",
          "Pray Maghrib and Isha combined and shortened",
          "Rest and engage in dhikr",
          "Collect pebbles for stoning (49 or 70)",
          "Leave after Fajr prayer (weak/elderly may leave after midnight)",
        ],
        duas: [],
        reference: "The Prophet ﷺ stayed at Muzdalifah during his Farewell Hajj. (Sahih Muslim)",
      },
    ],
    history: [
      {
        id: "prophet-stay",
        title: "Prophet's ﷺ Stay",
        period: "632 CE (10 AH)",
        description: "The Prophet Muhammad ﷺ spent the night here during his Farewell Hajj, establishing the practice.",
        significance: "A pillar of Hajj and time for worship",
        relatedProphets: ["muhammad"],
        quranicReferences: ["Surah Al-Baqarah (2:198)"],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGRlc2VydHxlbnwxfHx8fDE3NjE0NjUzNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Bring a mat or blanket to sit on",
      "Stay warm as desert nights can be cold",
      "Collect smooth, pea-sized pebbles",
      "A spiritual night under the stars",
    ],
  },
  {
    id: "jannat-al-mualla",
    name: "Jannat al-Mualla",
    arabicName: "جنة المعلى",
    category: "makkah-historical",
    coordinates: { lat: 21.4293, lng: 39.8236 },
    description: "Historical cemetery in Makkah where many of the Prophet's ﷺ relatives are buried",
    significance: "Burial place of Khadijah (RA), the Prophet's first wife, and many early Muslims.",
    relatedProphets: ["muhammad"],
    rituals: [],
    history: [
      {
        id: "ancient-cemetery",
        title: "Ancient Islamic Cemetery",
        period: "From the time of the Prophet ﷺ",
        description: "Many Companions and family members of the Prophet ﷺ are buried here, including his wife Khadijah and grandfather Abdul-Muttalib.",
        significance: "A place to remember the sacrifices of early Muslims",
        relatedProphets: ["muhammad"],
        quranicReferences: [],
      },
    ],
    images: [
      "https://images.unsplash.com/photo-1723372761855-bfec368005fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYXFpJTIwY2VtZXRlcnklMjBNZWRpbmF8ZW58MXx8fHwxNzYyNTM1MTA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    tips: [
      "Visit to remember and make dua for the deceased",
      "Follow Islamic etiquette when visiting",
      "Reflect on mortality and the hereafter",
      "Do not pray specifically at graves",
    ],
  },
];

export function getLocationById(id: string): Location | undefined {
  return locations.find(loc => loc.id === id);
}

export function getLocationsByCategory(category: Location['category']): Location[] {
  return locations.filter(loc => loc.category === category);
}

export function getLocationsForProphet(prophetId: string): Location[] {
  return locations.filter(loc => loc.relatedProphets.includes(prophetId));
}
