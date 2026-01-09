import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Search, Plus, MoreVertical } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { useLanguage } from "../contexts/LanguageContext";
import rihlahLogo from "figma:asset/be75ff6de91b5e30f0f78a0a4bffe1fde1c78c46.png";

interface Story {
  id: string;
  name: string;
  subtitle: string;
  image: string;
}

interface Album {
  id: string;
  title: string;
  subtitle: string;
  currentPhoto: number;
  totalPhotos: number;
  coverImage: string;
}

export function JourneyKeeper() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");

  const stories: Story[] = [
    {
      id: "1",
      name: "Amirah",
      subtitle: "Syafas",
      image: "https://images.unsplash.com/photo-1587745061211-65edaf5bcb1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxncmltJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjE0NjUzNDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: "2",
      name: "Zul",
      subtitle: "Helmi",
      image: "https://images.unsplash.com/photo-1623297990356-3a644b1b15d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBtdXNsaW0lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjE0NjUzNDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: "3",
      name: "Wani",
      subtitle: "Dhofi",
      image: "https://images.unsplash.com/photo-1646935977609-7c3f10fc06c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNsaW0lMjB3b21hbiUyMGhpamFifGVufDF8fHx8MTc2MTM3OTk5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: "4",
      name: "Azrina",
      subtitle: "Rina",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTQ2NTM0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const albums: Album[] = [
    {
      id: "1",
      title: "Little Pilgrims",
      subtitle: "Falling for Forever",
      currentPhoto: 1,
      totalPhotos: 4,
      coverImage: "https://images.unsplash.com/photo-1708762762005-dc787995aaf6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWxncmltJTIwY2hpbGQlMjBmYW1pbHl8ZW58MXx8fHwxNzYxNDkxMjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: "2",
      title: "A day at Masjid Nabawi",
      subtitle: "Lost in the Moment",
      currentPhoto: 1,
      totalPhotos: 7,
      coverImage: "https://images.unsplash.com/photo-1711261817080-8f064416206c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNqaWQlMjBuYWJhd2klMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzYxNDkxMjQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: "3",
      title: "A day At Jabal Thawr",
      subtitle: "Miraculous Protection",
      currentPhoto: 4,
      totalPhotos: 6,
      coverImage: "https://images.unsplash.com/photo-1663616146260-c8cec1a9a238?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBtb3VudGFpbiUyMGhpa2VyfGVufDF8fHx8MTc2MTQ5MTI0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: "4",
      title: "My first umrah",
      subtitle: "Shadow in the Rain",
      currentPhoto: 1,
      totalPhotos: 6,
      coverImage: "https://images.unsplash.com/photo-1758985776354-4df674930917?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bXJhaCUyMHBpbGdyaW0lMjBtZWNjYXxlbnwxfHx8fDE3NjE0OTEyNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#5C4033] via-[#6B4E3D] to-[#4A3528] pb-24">
      {/* Header */}
      <div className="p-6 pt-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl text-[#D4AF37]">Locket</h1>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-[#8B7355] hover:bg-[#8B7355]/90 w-12 h-12"
          >
            <MoreVertical className="w-6 h-6 text-white" />
          </Button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B7355]" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search your favorite memory..."
            className="pl-14 pr-4 bg-white/95 border-none rounded-full h-14 shadow-sm text-[#2D1810] placeholder:text-[#8B7355]"
          />
        </div>
      </div>

      {/* Stories */}
      <div className="px-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white">Sahabah's recent stories</h3>
          <button className="text-white hover:text-[#D4AF37] transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {stories.map((story) => (
            <div key={story.id} className="flex-shrink-0 text-center">
              <div className="w-20 h-20 rounded-full border-[3px] border-[#D4AF37] p-[2px] mb-2 cursor-pointer hover:scale-105 transition-transform bg-gradient-to-br from-[#C19A6B] to-[#D4AF37]">
                <ImageWithFallback
                  src={story.image}
                  alt={story.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <p className="text-xs text-white max-w-[80px] truncate">
                {story.name}
              </p>
              <p className="text-xs text-white/70 max-w-[80px] truncate">
                {story.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Albums */}
      <div className="px-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white">Recent Albums</h3>
          <button className="text-white hover:text-[#D4AF37] transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {albums.map((album) => (
            <Card
              key={album.id}
              className="bg-transparent border-none overflow-hidden cursor-pointer hover:scale-[1.02] transition-all rounded-3xl"
            >
              <div className="relative h-56">
                <ImageWithFallback
                  src={album.coverImage}
                  alt={album.title}
                  className="w-full h-full object-cover rounded-3xl"
                />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5">
                  <span className="text-[#2D1810] text-xs font-medium">
                    {album.currentPhoto}/{album.totalPhotos}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 rounded-b-3xl">
                  <h4 className="text-white mb-1">{album.title}</h4>
                  <p className="text-sm text-white/90 italic">{album.subtitle}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Floating Add Button */}
      <Dialog>
        <DialogTrigger asChild>
          <Button
            size="icon"
            className="fixed bottom-32 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-white hover:bg-white/90 shadow-2xl z-50"
          >
            <Plus className="w-8 h-8 text-[#2D1810]" />
          </Button>
        </DialogTrigger>
        <DialogContent className="bg-gradient-to-br from-[#F5EFE6] to-[#EFE8DC] border-none rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-[#2D1810]">New Memory</DialogTitle>
            <DialogDescription className="text-[#8B7355]">
              Create a new album to capture your journey memories
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm mb-2 block text-[#2D1810]">Album Title</label>
              <Input
                placeholder="Give this album a name..."
                className="bg-white border-none rounded-2xl"
              />
            </div>
            <div>
              <label className="text-sm mb-2 block text-[#2D1810]">Description</label>
              <Textarea
                placeholder="What made this moment special?"
                rows={4}
                className="bg-white border-none rounded-2xl"
              />
            </div>
            <Button className="w-full bg-gradient-to-r from-[#C19A6B] to-[#B8956A] hover:from-[#B8956A] hover:to-[#A67C52] text-white rounded-2xl h-12">
              Create Album
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
