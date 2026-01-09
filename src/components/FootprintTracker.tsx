import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { 
  Leaf, Droplet, Trash2, Award, TrendingUp, Plus, Star, Sparkles, 
  Zap, CheckCircle, Target, Trophy, Gift, ChevronRight, X, Lightbulb,
  Calendar, Filter, ArrowLeft, Info, BarChart3, TrendingDown, Clock
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { interpolate } from "../translations";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface Action {
  id: string;
  type: string;
  description: string;
  points: number;
  impact: string;
  date: string;
  icon: string;
  timestamp: number;
}

interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: number;
  icon: any;
  color: string;
}

interface QuickAction {
  id: string;
  title: string;
  icon: any;
  points: number;
  category: string;
  impact: string;
}

interface Achievement {
  name: string;
  description: string;
  earned: boolean;
  icon: string;
  requirement: string;
  progress?: number;
  total?: number;
}

export function FootprintTracker() {
  const { t } = useLanguage();
  const [totalPoints, setTotalPoints] = useState(245);
  const [weeklyGoal] = useState(300);
  const [showAddAction, setShowAddAction] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [showAllActions, setShowAllActions] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [filterCategory, setFilterCategory] = useState("all");
  const [streak, setStreak] = useState(7);
  const weeklyProgress = Math.round((totalPoints / weeklyGoal) * 100);

  const [actions, setActions] = useState<Action[]>([
    {
      id: "1",
      type: "Water",
      description: "Used refillable bottle",
      points: 10,
      impact: "Saved 2 plastic bottles",
      date: "Today",
      icon: "💧",
      timestamp: Date.now() - 3600000
    },
    {
      id: "2",
      type: "Waste",
      description: "Properly sorted recyclables",
      points: 15,
      impact: "Reduced landfill waste",
      date: "Today",
      icon: "♻️",
      timestamp: Date.now() - 7200000
    },
    {
      id: "3",
      type: "Energy",
      description: "Unplugged unused devices",
      points: 5,
      impact: "Conserved electricity",
      date: "Yesterday",
      icon: "⚡",
      timestamp: Date.now() - 86400000
    },
    {
      id: "4",
      type: "Water",
      description: "Took shorter shower",
      points: 12,
      impact: "Saved 20 liters of water",
      date: "Yesterday",
      icon: "💧",
      timestamp: Date.now() - 90000000
    },
    {
      id: "5",
      type: "Food",
      description: "Avoided food waste",
      points: 18,
      impact: "Prevented 500g waste",
      date: "2 days ago",
      icon: "🍃",
      timestamp: Date.now() - 172800000
    },
  ]);

  const [dailyChallenges, setDailyChallenges] = useState<Challenge[]>([
    {
      id: "c1",
      title: "Water Warrior",
      description: "Avoid single-use plastic today",
      progress: 2,
      target: 3,
      reward: 25,
      icon: Droplet,
      color: "#4A9EAF"
    },
    {
      id: "c2",
      title: "Zero Waste Champion",
      description: "Sort all waste correctly",
      progress: 1,
      target: 5,
      reward: 30,
      icon: Trash2,
      color: "#5A8F5F"
    },
    {
      id: "c3",
      title: "Energy Saver",
      description: "Minimize electricity usage",
      progress: 3,
      target: 3,
      reward: 20,
      icon: Zap,
      color: "#D4AF37"
    },
  ]);

  const quickActions: QuickAction[] = [
    { id: "qa1", title: "Used Refillable Bottle", icon: Droplet, points: 10, category: "Water", impact: "Saved 1 plastic bottle" },
    { id: "qa2", title: "Recycled Waste", icon: Trash2, points: 15, category: "Waste", impact: "Reduced landfill" },
    { id: "qa3", title: "Avoided Food Waste", icon: Leaf, points: 12, category: "Food", impact: "Prevented waste" },
    { id: "qa4", title: "Unplugged Devices", icon: Zap, points: 8, category: "Energy", impact: "Saved energy" },
    { id: "qa5", title: "Used Reusable Bag", icon: Leaf, points: 10, category: "Waste", impact: "No plastic bags" },
    { id: "qa6", title: "Composted Organics", icon: Leaf, points: 20, category: "Waste", impact: "Enriched soil" },
    { id: "qa7", title: "Took Shorter Shower", icon: Droplet, points: 12, category: "Water", impact: "Saved water" },
    { id: "qa8", title: "Used Public Transport", icon: Leaf, points: 25, category: "Transport", impact: "Reduced emissions" },
  ];

  const categories = [
    {
      name: "Water Conservation",
      icon: Droplet,
      points: 85,
      gradient: "from-[#4A9EAF] to-[#2E7D8E]",
      items: 8,
      trend: "+12%",
      type: "Water"
    },
    {
      name: "Waste Reduction",
      icon: Trash2,
      points: 120,
      gradient: "from-[#5A8F5F] to-[#3D6E41]",
      items: 15,
      trend: "+25%",
      type: "Waste"
    },
    {
      name: "Sustainable Actions",
      icon: Leaf,
      points: 40,
      gradient: "from-[#C19A6B] to-[#B8956A]",
      items: 5,
      trend: "+8%",
      type: "Food"
    },
  ];

  const achievements: Achievement[] = [
    { name: "First Steps", description: "Log your first action", earned: true, icon: "🌱", requirement: "Complete 1 action", progress: 1, total: 1 },
    { name: "Water Saver", description: "Save 10 bottles", earned: true, icon: "💧", requirement: "Save 10 plastic bottles", progress: 10, total: 10 },
    { name: "Week Warrior", description: "7 day streak", earned: true, icon: "🔥", requirement: "Maintain 7-day streak", progress: 7, total: 7 },
    { name: "Eco Champion", description: "Earn 500 points", earned: false, icon: "🏆", requirement: "Reach 500 total points", progress: 245, total: 500 },
    { name: "Zero Waste", description: "Perfect waste sorting", earned: false, icon: "♻️", requirement: "Sort 20 items correctly", progress: 15, total: 20 },
    { name: "Sustainability Star", description: "Complete 50 actions", earned: false, icon: "⭐", requirement: "Log 50 actions", progress: 31, total: 50 },
  ];

  const tips = [
    {
      id: "t1",
      title: "Reduce Plastic Usage",
      description: "Bring your own reusable water bottle and shopping bags to reduce plastic waste.",
      icon: Droplet,
      color: "#4A9EAF",
      hadith: "The Earth is green and beautiful, and Allah has appointed you His stewards over it. (Muslim)"
    },
    {
      id: "t2",
      title: "Conserve Water During Wudu",
      description: "Use minimal water during ablution. The Prophet ﷺ used only a handful of water.",
      icon: Droplet,
      color: "#2E7D8E",
      hadith: "Do not waste water even if you are at a running stream. (Ibn Majah)"
    },
    {
      id: "t3",
      title: "Avoid Food Waste",
      description: "Take only what you can eat. Wasting food is strongly discouraged in Islam.",
      icon: Leaf,
      color: "#5A8F5F",
      hadith: "Eat and drink, but be not excessive. Indeed, He likes not those who commit excess. (Quran 7:31)"
    },
    {
      id: "t4",
      title: "Recycle and Reuse",
      description: "Sort waste properly and look for ways to reuse items before discarding.",
      icon: Trash2,
      color: "#6FB98F",
      hadith: "And do not commit abuse on the earth, spreading corruption. (Quran 2:60)"
    },
  ];

  // Calculate statistics
  const weeklyData = [
    { name: 'Mon', points: 35 },
    { name: 'Tue', points: 42 },
    { name: 'Wed', points: 38 },
    { name: 'Thu', points: 50 },
    { name: 'Fri', points: 45 },
    { name: 'Sat', points: 25 },
    { name: 'Sun', points: 10 },
  ];

  const categoryData = [
    { name: 'Water', value: 85, color: '#4A9EAF' },
    { name: 'Waste', value: 120, color: '#5A8F5F' },
    { name: 'Food', value: 40, color: '#C19A6B' },
  ];

  const handleLogAction = (action: QuickAction) => {
    const newAction: Action = {
      id: Date.now().toString(),
      type: action.category,
      description: action.title,
      points: action.points,
      impact: action.impact,
      date: "Just now",
      icon: getEmojiForCategory(action.category),
      timestamp: Date.now()
    };

    setActions([newAction, ...actions]);
    setTotalPoints(totalPoints + action.points);
    setShowAddAction(false);
    
    // Check if this completes a challenge
    const updatedChallenges = dailyChallenges.map(challenge => {
      if (challenge.progress < challenge.target && 
          ((challenge.id === "c1" && action.category === "Water") ||
           (challenge.id === "c2" && action.category === "Waste") ||
           (challenge.id === "c3" && action.category === "Energy"))) {
        const newProgress = challenge.progress + 1;
        if (newProgress === challenge.target) {
          setTotalPoints(prev => prev + challenge.reward);
        }
        return { ...challenge, progress: newProgress };
      }
      return challenge;
    });
    setDailyChallenges(updatedChallenges);
  };

  const getEmojiForCategory = (category: string) => {
    const emojiMap: { [key: string]: string } = {
      "Water": "💧",
      "Waste": "♻️",
      "Food": "🍃",
      "Energy": "⚡",
      "Transport": "🚌",
    };
    return emojiMap[category] || "🌱";
  };

  const getFilteredActions = () => {
    if (filterCategory === "all") return actions;
    return actions.filter(action => action.type === filterCategory);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5E8D8] via-[#EFE8DC] to-background dark:from-[#0A1628] dark:via-[#1A2838] dark:to-background pb-24">
      {/* Illustrative Nature Hero */}
      <div className="relative h-80 overflow-hidden bg-gradient-to-b from-[#3D6E41] via-[#5A8F5F] to-[#F5E8D8] dark:from-[#1A3D1F] dark:via-[#2A5A2F] dark:to-[#0A1628]">
        {/* Forest Background */}
        <div className="absolute inset-0 opacity-40">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1729011373667-cc344d939de6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBuYXR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzYxNDc4MTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Nature"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Animated floating elements */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-[#D4AF37] rounded-full animate-float-slow"
            style={{
              top: `${20 + Math.random() * 50}%`,
              left: `${10 + Math.random() * 80}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: 0.4 + Math.random() * 0.4
            }}
          />
        ))}

        {/* Content */}
        <div className="p-6 pt-12 relative z-10">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[#5A8F5F] to-[#3D6E41] flex items-center justify-center shadow-xl animate-pulse">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-4 h-4 text-[#D4AF37]" />
                  <h1 className="text-white text-2xl">Amanah Footprint</h1>
                </div>
                <p className="text-sm text-white/80">
                  Track your environmental impact
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="flex gap-3 mb-4">
            <Button
              onClick={() => setShowTips(true)}
              className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl h-auto py-3 px-4"
            >
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-white" />
                <span className="text-white text-sm">Tips</span>
              </div>
            </Button>
          </div>

          {/* Streak Badge */}
          <div className="flex gap-3">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20">
              <div className="text-2xl">🔥</div>
              <div>
                <p className="text-xs text-white/70">Daily Streak</p>
                <p className="text-white">{streak} days</p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20">
              <Award className="w-5 h-5 text-[#D4AF37]" />
              <div>
                <p className="text-xs text-white/70">Total Points</p>
                <p className="text-white">{totalPoints}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#F5E8D8] dark:from-[#0A1628] to-transparent" />
      </div>

      {/* Content */}
      <div className="px-6 -mt-8 relative z-10 space-y-6">
        {/* Progress Card */}
        <Card className="p-6 bg-gradient-to-br from-[#2D1810] to-[#4A2F1F] text-white border-none shadow-2xl rounded-[2rem] relative overflow-hidden animate-slide-up">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#5A8F5F]/10 rounded-full blur-2xl" />
          
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white/70 text-sm mb-1 flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#D4AF37]" />
                  Weekly Goal
                </p>
                <h3 className="text-white text-2xl">{totalPoints} / {weeklyGoal} points</h3>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#5A8F5F] to-[#3D6E41] rounded-3xl blur-lg opacity-50 animate-pulse" />
                <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#5A8F5F] to-[#3D6E41] flex items-center justify-center shadow-2xl">
                  <span className="text-3xl">{weeklyProgress}%</span>
                </div>
              </div>
            </div>
            <Progress value={weeklyProgress} className="h-4 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-[#5A8F5F] [&>div]:via-[#6FB98F] [&>div]:to-[#5A8F5F] rounded-full shadow-inner" />
            <p className="text-white/90 text-sm mt-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-[#5FB87C] rounded-full animate-pulse" />
              {weeklyProgress >= 100 ? "🎉 Goal achieved! Amazing work!" : `${weeklyGoal - totalPoints} points to reach your goal`}
            </p>
          </div>
        </Card>

        {/* Daily Challenges */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="text-foreground">Daily Challenges</h3>
            </div>
            <Badge className="bg-gradient-to-r from-[#D4AF37] to-[#C19A6B] text-white border-none rounded-full">
              Today
            </Badge>
          </div>

          <div className="space-y-3">
            {dailyChallenges.map((challenge) => {
              const Icon = challenge.icon;
              const isComplete = challenge.progress >= challenge.target;
              const progressPercent = (challenge.progress / challenge.target) * 100;

              return (
                <Card
                  key={challenge.id}
                  className={`p-5 bg-card border-none shadow-lg rounded-[1.5rem] transition-all hover:shadow-xl ${
                    isComplete ? 'ring-2 ring-[#5A8F5F]' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${challenge.color}20, ${challenge.color}10)`
                      }}
                    >
                      {isComplete ? (
                        <CheckCircle className="w-7 h-7 text-[#5A8F5F]" />
                      ) : (
                        <Icon className="w-7 h-7" style={{ color: challenge.color }} />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-foreground mb-1">{challenge.title}</h4>
                          <p className="text-xs text-muted-foreground">{challenge.description}</p>
                        </div>
                        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#D4AF37]/10">
                          <Gift className="w-3 h-3 text-[#D4AF37]" />
                          <span className="text-xs text-[#D4AF37]">+{challenge.reward}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Progress value={progressPercent} className="h-2 bg-muted [&>div]:bg-gradient-to-r [&>div]:from-[#5A8F5F] [&>div]:to-[#3D6E41]" />
                        <p className="text-xs text-muted-foreground">
                          {challenge.progress} / {challenge.target} {isComplete && "✨ Complete!"}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Islamic Guidance */}
        <Card className="p-0 bg-card border-none shadow-xl rounded-[2rem] overflow-hidden animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative h-32 bg-gradient-to-br from-[#3D6E41] to-[#5A8F5F]">
            <div className="absolute inset-0 opacity-20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1593793837604-ae4ba38bd5c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMG5hdHVyZSUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc2MTQ3NjY2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Nature"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 left-6 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center shadow-xl">
              <Lightbulb className="w-8 h-8 text-white" />
            </div>
          </div>

          <div className="pt-12 px-6 pb-6">
            <h4 className="text-foreground mb-3">Environmental Stewardship in Islam</h4>
            <p className="text-sm text-muted-foreground leading-relaxed italic mb-2">
              "And do not commit abuse on the earth, spreading corruption"
            </p>
            <p className="text-xs text-muted-foreground">Qur'an 2:60</p>
          </div>
        </Card>

        {/* Categories */}
        <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-foreground">Your Impact Categories</h3>
          </div>

          <div className="space-y-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Card
                  key={category.name}
                  onClick={() => setSelectedCategory(category.type)}
                  className="p-5 bg-card border-none shadow-lg rounded-[1.5rem] hover:shadow-xl transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-foreground">{category.name}</h4>
                        <Badge className="bg-[#5A8F5F]/10 text-[#5A8F5F] border-none">
                          {category.trend}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="text-sm text-muted-foreground">{category.points} points</p>
                        <p className="text-xs text-muted-foreground">• {category.items} actions</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all" />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Recent Actions */}
        <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-foreground">Recent Actions</h3>
            <Badge className="bg-gradient-to-r from-[#5A8F5F] to-[#3D6E41] text-white border-none rounded-full">
              +{actions.slice(0, 5).reduce((acc, a) => acc + a.points, 0)} pts
            </Badge>
          </div>

          <div className="space-y-3">
            {actions.slice(0, 5).map((action) => (
              <Card
                key={action.id}
                className="p-4 bg-card border-none shadow-lg rounded-[1.5rem] hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5A8F5F] to-[#3D6E41] flex items-center justify-center shadow-md text-xl">
                      {action.icon}
                    </div>
                    <div className="flex-1">
                      <h5 className="text-foreground">{action.description}</h5>
                      <p className="text-xs text-muted-foreground">{action.impact}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="px-3 py-1 rounded-full bg-[#D4AF37]/10 mb-1">
                      <span className="text-sm text-[#D4AF37]">+{action.points}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{action.date}</span>
                  </div>
                </div>
              </Card>
            ))}
            
            {actions.length > 5 && (
              <Button
                onClick={() => setShowAllActions(true)}
                variant="outline"
                className="w-full rounded-2xl border-2 border-dashed border-muted-foreground/20 hover:border-[#D4AF37] hover:bg-[#D4AF37]/5"
              >
                <Clock className="w-4 h-4 mr-2" />
                View All {actions.length} Actions
              </Button>
            )}
          </div>
        </div>

        {/* Achievements */}
        <Card className="overflow-hidden bg-card border-none shadow-xl rounded-[2rem] animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <div className="relative h-32 overflow-hidden bg-gradient-to-br from-[#2D1810] to-[#4A2F1F]">
            <div className="absolute inset-0 opacity-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1593793837604-ae4ba38bd5c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMG5hdHVyZSUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc2MTQ3NjY2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Achievements"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-between px-6">
              <div className="flex items-center gap-3">
                <Trophy className="w-8 h-8 text-[#D4AF37]" />
                <h3 className="text-white">Achievements</h3>
              </div>
              <Badge className="bg-white/20 text-white border-none">
                {achievements.filter(a => a.earned).length}/{achievements.length}
              </Badge>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-3 gap-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.name}
                  className={`p-4 rounded-2xl text-center transition-all ${
                    achievement.earned
                      ? "bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] shadow-md"
                      : "bg-muted/50"
                  }`}
                >
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <p
                    className={`text-xs ${
                      achievement.earned ? "text-white" : "text-muted-foreground"
                    }`}
                  >
                    {achievement.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Floating Add Button */}
      <Button
        size="icon"
        onClick={() => setShowAddAction(true)}
        className="fixed bottom-28 right-6 w-16 h-16 rounded-3xl bg-gradient-to-br from-[#5A8F5F] to-[#3D6E41] hover:from-[#3D6E41] hover:to-[#5A8F5F] shadow-2xl hover:scale-110 transition-transform z-40"
      >
        <Plus className="w-7 h-7 text-white" />
      </Button>

      {/* Add Action Dialog */}
      <Dialog open={showAddAction} onOpenChange={setShowAddAction}>
        <DialogContent className="bg-card border-none rounded-[2rem] max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              Log Your Action
            </DialogTitle>
            <DialogDescription>
              Select an eco-friendly action you completed to earn points
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => handleLogAction(action)}
                  className="w-full p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-all hover:scale-[1.02] active:scale-[0.98] text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5A8F5F] to-[#3D6E41] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h5 className="text-foreground">{action.title}</h5>
                        <Badge className="bg-[#D4AF37]/10 text-[#D4AF37] border-none text-xs">
                          +{action.points}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{action.impact}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>

      {/* Category Detail Dialog */}
      <Dialog open={selectedCategory !== null} onOpenChange={() => setSelectedCategory(null)}>
        <DialogContent className="bg-card border-none rounded-[2rem] max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              {selectedCategory === "Water" && <Droplet className="w-5 h-5 text-[#4A9EAF]" />}
              {selectedCategory === "Waste" && <Trash2 className="w-5 h-5 text-[#5A8F5F]" />}
              {selectedCategory === "Food" && <Leaf className="w-5 h-5 text-[#C19A6B]" />}
              {selectedCategory} Actions
            </DialogTitle>
            <DialogDescription>
              View all your {selectedCategory?.toLowerCase()} conservation actions
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto">
            {actions.filter(a => a.type === selectedCategory).map((action) => (
              <Card key={action.id} className="p-4 bg-muted/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="text-2xl">{action.icon}</div>
                    <div>
                      <h5 className="text-foreground">{action.description}</h5>
                      <p className="text-xs text-muted-foreground">{action.impact}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#D4AF37]">+{action.points}</p>
                    <p className="text-xs text-muted-foreground">{action.date}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* All Actions Dialog */}
      <Dialog open={showAllActions} onOpenChange={setShowAllActions}>
        <DialogContent className="bg-card border-none rounded-[2rem] max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <Calendar className="w-5 h-5 text-[#D4AF37]" />
              All Actions History
            </DialogTitle>
            <DialogDescription>
              View and filter your complete action history
            </DialogDescription>
          </DialogHeader>
          
          {/* Filter */}
          <div className="mt-4">
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="rounded-2xl">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Water">Water</SelectItem>
                <SelectItem value="Waste">Waste</SelectItem>
                <SelectItem value="Food">Food</SelectItem>
                <SelectItem value="Energy">Energy</SelectItem>
                <SelectItem value="Transport">Transport</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3 max-h-[50vh] overflow-y-auto">
            {getFilteredActions().map((action) => (
              <Card key={action.id} className="p-4 bg-muted/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="text-2xl">{action.icon}</div>
                    <div>
                      <h5 className="text-foreground">{action.description}</h5>
                      <p className="text-xs text-muted-foreground">{action.impact}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-[#D4AF37]">+{action.points}</p>
                    <p className="text-xs text-muted-foreground">{action.date}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Achievement Detail Dialog */}
      <Dialog open={selectedAchievement !== null} onOpenChange={() => setSelectedAchievement(null)}>
        <DialogContent className="bg-card border-none rounded-[2rem] max-w-sm">
          {selectedAchievement && (
            <>
              <DialogHeader>
                <DialogTitle className="sr-only">Achievement Details</DialogTitle>
                <DialogDescription className="sr-only">
                  View achievement progress and requirements
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col items-center text-center pt-6">
                <div className={`w-24 h-24 rounded-3xl flex items-center justify-center mb-4 ${
                  selectedAchievement.earned 
                    ? 'bg-gradient-to-br from-[#D4AF37] to-[#C19A6B]' 
                    : 'bg-muted'
                }`}>
                  <span className="text-5xl">{selectedAchievement.icon}</span>
                </div>
                <h3 className="text-foreground text-xl mb-2">{selectedAchievement.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{selectedAchievement.description}</p>
                
                {selectedAchievement.earned ? (
                  <Badge className="bg-[#5A8F5F] text-white border-none">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Unlocked!
                  </Badge>
                ) : (
                  <div className="w-full">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-muted-foreground">{selectedAchievement.requirement}</p>
                      <p className="text-sm text-[#D4AF37]">{selectedAchievement.progress}/{selectedAchievement.total}</p>
                    </div>
                    <Progress 
                      value={(selectedAchievement.progress! / selectedAchievement.total!) * 100} 
                      className="h-2 bg-muted [&>div]:bg-gradient-to-r [&>div]:from-[#D4AF37] [&>div]:to-[#C19A6B]" 
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Tips Dialog */}
      <Dialog open={showTips} onOpenChange={setShowTips}>
        <DialogContent className="bg-card border-none rounded-[2rem] max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <Lightbulb className="w-5 h-5 text-[#D4AF37]" />
              Sustainability Tips
            </DialogTitle>
            <DialogDescription>
              Islamic guidance for environmental stewardship
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-4 max-h-[60vh] overflow-y-auto">
            {tips.map((tip) => {
              const Icon = tip.icon;
              return (
                <Card key={tip.id} className="p-5 bg-muted/50 border-none">
                  <div className="flex gap-3 mb-3">
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0"
                      style={{ background: `linear-gradient(135deg, ${tip.color}20, ${tip.color}10)` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: tip.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-foreground mb-2">{tip.title}</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
                    </div>
                  </div>
                  <div className="pl-15 pt-3 border-t border-border/50">
                    <p className="text-xs text-muted-foreground italic">{tip.hadith}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>

      {/* Statistics Dialog */}
      <Dialog open={showStats} onOpenChange={setShowStats}>
        <DialogContent className="bg-card border-none rounded-[2rem] max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-foreground">
              <BarChart3 className="w-5 h-5 text-[#D4AF37]" />
              Your Statistics
            </DialogTitle>
            <DialogDescription>
              View your weekly progress and category breakdown
            </DialogDescription>
          </DialogHeader>
          
          <Tabs defaultValue="weekly" className="mt-4">
            <TabsList className="grid w-full grid-cols-2 rounded-2xl">
              <TabsTrigger value="weekly" className="rounded-2xl">Weekly</TabsTrigger>
              <TabsTrigger value="category" className="rounded-2xl">By Category</TabsTrigger>
            </TabsList>
            
            <TabsContent value="weekly" className="mt-6">
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <Card className="p-4 bg-muted/50 border-none text-center">
                    <p className="text-2xl mb-1">🔥</p>
                    <p className="text-xs text-muted-foreground">Streak</p>
                    <p className="text-foreground">{streak} days</p>
                  </Card>
                  <Card className="p-4 bg-muted/50 border-none text-center">
                    <p className="text-2xl mb-1">⭐</p>
                    <p className="text-xs text-muted-foreground">Total Points</p>
                    <p className="text-foreground">{totalPoints}</p>
                  </Card>
                  <Card className="p-4 bg-muted/50 border-none text-center">
                    <p className="text-2xl mb-1">📊</p>
                    <p className="text-xs text-muted-foreground">Actions</p>
                    <p className="text-foreground">{actions.length}</p>
                  </Card>
                </div>
                
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                      <YAxis stroke="hsl(var(--muted-foreground))" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(var(--card))',
                          border: 'none',
                          borderRadius: '12px',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}
                      />
                      <Bar dataKey="points" fill="#5A8F5F" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="category" className="mt-6">
              <div className="space-y-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => entry.name}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="space-y-2">
                  {categoryData.map((cat) => (
                    <div key={cat.name} className="flex items-center justify-between p-3 rounded-2xl bg-muted/50">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: cat.color }} />
                        <p className="text-foreground">{cat.name}</p>
                      </div>
                      <p className="text-muted-foreground">{cat.value} pts</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
