import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar } from "./ui/avatar";
import { 
  Users, 
  MessageCircle, 
  Image as ImageIcon,
  MapPin,
  Heart,
  Send,
  Camera,
  Sparkles,
  Clock,
  CheckCircle2,
  Radio,
  TrendingUp,
  Flame,
  Award,
  Share2,
  Bookmark,
  MoreHorizontal,
  ThumbsUp,
  Zap,
  Globe
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Input } from "./ui/input";
import { BackgroundScene } from "./illustrations/BackgroundScene";
import { motion, AnimatePresence } from "motion/react";

interface CommunityHubProps {
  onNavigate: (view: string) => void;
}

export function CommunityHub({ onNavigate }: CommunityHubProps) {
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [savedPosts, setSavedPosts] = useState<Set<number>>(new Set());
  const [activeTab, setActiveTab] = useState<"feed" | "trending" | "nearby">("feed");
  const [liveCount, setLiveCount] = useState(42);

  // Simulate live member count updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const groupMembers = [
    { name: "Ahmad", avatar: "https://images.unsplash.com/photo-1746309820725-7b20b6e82cef?w=100", status: "active", location: "Kaaba", lastActive: "now" },
    { name: "Fatima", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100", status: "active", location: "Safa", lastActive: "2m" },
    { name: "Yusuf", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100", status: "away", location: "Hotel", lastActive: "15m" },
    { name: "Aisha", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100", status: "active", location: "Marwah", lastActive: "5m" },
    { name: "Omar", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100", status: "offline", location: "Mina", lastActive: "2h" },
  ];

  const communityPosts = [
    {
      id: 1,
      author: "Fatima",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      time: "2 hours ago",
      location: "Masjid al-Haram",
      content: "Alhamdulillah! Just completed my first Tawaf. The feeling is indescribable. May Allah accept all our efforts. 🤲",
      image: "https://images.unsplash.com/photo-1704104501136-8f35402af395?w=600",
      likes: 24,
      comments: 8,
      isLive: false,
      badge: "🔥 Trending"
    },
    {
      id: 2,
      author: "Yusuf",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      time: "5 hours ago",
      location: "Safa & Marwah",
      content: "Remember to stay hydrated during Sa'i. The heat is intense but the spiritual reward is worth it! 💚",
      likes: 18,
      comments: 5,
      isLive: false,
      badge: null
    },
    {
      id: 3,
      author: "Ahmad",
      avatar: "https://images.unsplash.com/photo-1746309820725-7b20b6e82cef?w=100",
      time: "Just now",
      location: "Kaaba",
      content: "LIVE: Performing Tawaf right now! SubhanAllah, the energy here is incredible. Making dua for everyone! ✨",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=600",
      likes: 47,
      comments: 12,
      isLive: true,
      badge: "🔴 LIVE"
    }
  ];

  const toggleLike = (postId: number) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const toggleSave = (postId: number) => {
    setSavedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5E8D8] via-[#EFE8DC] to-background dark:from-[#0A1628] dark:via-[#1A2838] pb-24 relative overflow-hidden">
      {/* Illustrative Hero Header */}
      <div className="relative h-64 overflow-hidden rounded-b-[3rem]">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4E4C8] via-[#E8D9C0] to-[#DCC9AC] dark:from-[#0F1C2E] dark:via-[#1A2840] dark:to-[#243548]" />
        
        {/* Illustrated Background Scene */}
        <BackgroundScene variant="community" className="text-white/20" />

        {/* Animated floating particles */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#6FB98F] rounded-full"
              animate={{
                y: [0, -100],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
              style={{
                left: `${10 + i * 8}%`,
                bottom: 0,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 p-6 pt-12 flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#8FD9AF] to-[#7FC99F] dark:from-[#6FB98F] dark:to-[#5A9F7F] rounded-3xl blur-2xl opacity-50 animate-pulse" />
              <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-[#8FD9AF] to-[#7FC99F] dark:from-[#6FB98F] dark:to-[#5A9F7F] flex items-center justify-center shadow-2xl">
                <Users className="w-10 h-10 text-white" />
              </div>
            </div>
          </motion.div>

          {/* Live member count */}
          <motion.div
            className="flex items-center justify-center gap-2 mb-3 mt-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="flex -space-x-2">
              {groupMembers.slice(0, 3).map((member, i) => (
                <motion.div
                  key={i}
                  className="relative"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-8 h-8 rounded-full border-3 border-[#F5E8D8] dark:border-[#1A2840] overflow-hidden ring-2 ring-[#6FB98F]/30 shadow-lg">
                    <ImageWithFallback src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  {member.status === "active" && (
                    <motion.div
                      className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-[#5FB87C] rounded-full border-2 border-[#F5E8D8] dark:border-[#1A2840]"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              ))}
            </div>
            <Badge className="bg-[#8FD9AF]/30 dark:bg-[#6FB98F]/20 text-[#2D7F5F] dark:text-[#6FB98F] border border-[#6FB98F]/40 dark:border-[#6FB98F]/30 backdrop-blur-sm">
              <motion.span
                key={liveCount}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring" }}
              >
                {liveCount} Online
              </motion.span>
            </Badge>
          </motion.div>

          <h1 className="text-[#5D4431] dark:text-white text-3xl mb-2">Community Hub</h1>
          <p className="text-[#8B7355] dark:text-white/80 max-w-md text-sm">
            Stay connected with pilgrims worldwide
          </p>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="px-6 mt-6">
        <div className="grid grid-cols-3 gap-3">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Card className="p-4 bg-gradient-to-br from-orange-500 to-red-500 border-none shadow-lg rounded-2xl text-white">
              <div className="flex items-center gap-2 mb-1">
                <Flame className="w-5 h-5" />
                <span className="text-xs opacity-90">Trending</span>
              </div>
              <p className="text-2xl font-bold">24</p>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Card className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 border-none shadow-lg rounded-2xl text-white">
              <div className="flex items-center gap-2 mb-1">
                <Globe className="w-5 h-5" />
                <span className="text-xs opacity-90">Countries</span>
              </div>
              <p className="text-2xl font-bold">47</p>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Card className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 border-none shadow-lg rounded-2xl text-white">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-5 h-5" />
                <span className="text-xs opacity-90">Top Posts</span>
              </div>
              <p className="text-2xl font-bold">156</p>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Live Group Tracking Card */}
      <div className="px-6 mt-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card
            className="p-6 bg-card border-none shadow-xl rounded-[2rem] relative overflow-hidden cursor-pointer"
            onClick={() => onNavigate("group")}
          >
            {/* Animated background gradient */}
            <motion.div
              className="absolute top-0 right-0 w-32 h-32 bg-[#6FB98F]/10 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <motion.div
                      className="w-2 h-2 bg-[#5FB87C] rounded-full"
                      animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="text-sm text-muted-foreground">Live Tracking</span>
                  </div>
                  <h3 className="text-foreground text-xl">My Umrah Group</h3>
                </div>
                <div className="p-3 rounded-full bg-gradient-to-br from-[#6FB98F] to-[#5A9F7F] shadow-lg">
                  <Radio className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Animated member list */}
              <div className="space-y-3 mb-4">
                {groupMembers.slice(0, 3).map((member, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-2xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-background shadow-md">
                          <ImageWithFallback src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                        </div>
                        <motion.div
                          className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-background ${
                            member.status === "active" ? "bg-[#5FB87C]" : member.status === "away" ? "bg-[#F4A460]" : "bg-muted-foreground"
                          }`}
                          animate={member.status === "active" ? { scale: [1, 1.3, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>
                      <div>
                        <p className="text-foreground">{member.name}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          <span>{member.location}</span>
                          <span>•</span>
                          <span>{member.lastActive}</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {member.status}
                    </Badge>
                  </motion.div>
                ))}
              </div>

              <Button
                className="w-full bg-gradient-to-r from-[#6FB98F] to-[#5A9F7F] hover:from-[#5A9F7F] hover:to-[#6FB98F] text-white border-none shadow-lg rounded-2xl h-12"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate("group");
                }}
              >
                <MapPin className="w-4 h-4 mr-2" />
                View Live Map
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Feed Tabs */}
      <div className="px-6 mt-6">
        <div className="flex gap-2 bg-muted/50 p-1 rounded-2xl">
          {[
            { id: "feed", label: "Feed", icon: MessageCircle },
            { id: "trending", label: "Trending", icon: TrendingUp },
            { id: "nearby", label: "Nearby", icon: MapPin },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${
                activeTab === id
                  ? "bg-card shadow-lg text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Community Feed */}
      <div className="px-6 mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {communityPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-5 bg-card border-none shadow-lg rounded-[2rem] overflow-hidden hover:shadow-xl transition-all">
                  {/* Post Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-background shadow-md">
                          <ImageWithFallback src={post.avatar} alt={post.author} className="w-full h-full object-cover" />
                        </div>
                        {post.isLive && (
                          <motion.div
                            className="absolute -top-1 -right-1 bg-red-500 rounded-full px-2 py-0.5 text-white text-[10px] font-bold"
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            LIVE
                          </motion.div>
                        )}
                      </div>
                      <div>
                        <p className="text-foreground font-medium">{post.author}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          <span>{post.time}</span>
                          <span>•</span>
                          <MapPin className="w-3 h-3" />
                          <span>{post.location}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <MoreHorizontal className="w-5 h-5" />
                    </Button>
                  </div>

                  {/* Badge */}
                  {post.badge && (
                    <Badge className={`mb-3 ${
                      post.isLive
                        ? "bg-red-500/10 text-red-500 border-red-500/20"
                        : "bg-orange-500/10 text-orange-500 border-orange-500/20"
                    }`}>
                      {post.badge}
                    </Badge>
                  )}

                  {/* Post Content */}
                  <p className="text-foreground mb-4 leading-relaxed">
                    {post.content}
                  </p>

                  {/* Post Image */}
                  {post.image && (
                    <motion.div
                      className="relative h-56 rounded-2xl overflow-hidden mb-4"
                      whileHover={{ scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <ImageWithFallback
                        src={post.image}
                        alt="Post"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </motion.div>
                  )}

                  {/* Post Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleLike(post.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                          likedPosts.has(post.id)
                            ? "bg-red-500/10 text-red-500"
                            : "hover:bg-muted"
                        }`}
                      >
                        <Heart
                          className={`w-5 h-5 ${likedPosts.has(post.id) ? "fill-current" : ""}`}
                        />
                        <span className="text-sm font-medium">
                          {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                        </span>
                      </motion.button>

                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-muted transition-all"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span className="text-sm font-medium">{post.comments}</span>
                      </motion.button>
                    </div>

                    <div className="flex items-center gap-2">
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-full hover:bg-muted transition-all"
                      >
                        <Share2 className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleSave(post.id)}
                        className={`p-2 rounded-full transition-all ${
                          savedPosts.has(post.id)
                            ? "bg-blue-500/10 text-blue-500"
                            : "hover:bg-muted"
                        }`}
                      >
                        <Bookmark
                          className={`w-5 h-5 ${savedPosts.has(post.id) ? "fill-current" : ""}`}
                        />
                      </motion.button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Create Post Floating Button */}
      <motion.div
        className="px-6 mt-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card
            className="p-4 bg-gradient-to-r from-[#6FB98F] to-[#5A9F7F] border-none shadow-xl rounded-[2rem] cursor-pointer"
            onClick={() => onNavigate("journey-keeper")}
          >
            <div className="flex items-center gap-3 text-white">
              <motion.div
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Camera className="w-6 h-6" />
              </motion.div>
              <div className="flex-1">
                <p className="font-medium">Share your journey</p>
                <p className="text-xs text-white/80">Post photos, updates, or reflections</p>
              </div>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Send className="w-5 h-5" />
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
