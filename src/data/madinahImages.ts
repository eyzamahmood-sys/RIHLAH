// Madinah Location Images from Figma
import imgMasjidNabawi from "figma:asset/901956ce8e8c5cef718687e22874fbd33d542582.png";
import imgArRawdah from "figma:asset/9272e74c6474a90756caf1c613bc1d1153699f57.png";
import imgMasjidQuba from "figma:asset/0a31faa1253c2124ce47ab01c10a6e318c8e4a09.png";
import imgJannatAlBaqi from "figma:asset/f96982ea85fc941eda1eb207c1551a1887c3bb69.png";

export const madinahImages = {
  masjidNabawi: imgMasjidNabawi,
  arRawdah: imgArRawdah,
  masjidQuba: imgMasjidQuba,
  jannatAlBaqi: imgJannatAlBaqi
};

export const madinahLocationData = [
  {
    id: "masjid-nabawi",
    name: "Masjid Nabawi",
    tagline: "The Prophet's Mosque ﷺ",
    description: "The second holiest mosque in Islam, built by Prophet Muhammad ﷺ",
    gradient: "from-[#5a8f5f] to-[#3d6e41]",
    bgColor: "bg-[#3d6e41]",
    image: imgMasjidNabawi,
    badge: "Sacred",
    rating: 5.0
  },
  {
    id: "ar-rawdah",
    name: "Ar-Rawdah",
    tagline: "Paradise Garden of the Earth",
    description: "The blessed area between the Prophet's tomb and his pulpit",
    gradient: "from-[#6fb98f] to-[#5a9f7f]",
    bgColor: "bg-[#5a9f7f]",
    image: imgArRawdah,
    badge: "Sacred",
    rating: 5.0
  },
  {
    id: "masjid-quba",
    name: "Masjid Quba",
    tagline: "The first mosque built in Islam",
    description: "Built by Prophet Muhammad ﷺ upon arriving in Madinah",
    gradient: "from-[#7fb8c9] to-[#5f98a9]",
    bgColor: "bg-[#5f98a9]",
    image: imgMasjidQuba,
    badge: "Sacred",
    rating: 5.0
  },
  {
    id: "jannat-al-baqi",
    name: "Jannat al-Baqi",
    tagline: "The graves of the people",
    description: "Historical cemetery containing graves of Prophet's family and companions",
    gradient: "from-[#9b8b7e] to-[#7f6f62]",
    bgColor: "bg-[#7f6f62]",
    image: imgJannatAlBaqi,
    badge: "Sacred",
    rating: 5.0
  }
];
