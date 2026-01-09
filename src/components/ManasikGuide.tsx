import { useState } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { CheckCircle2, Circle, Book, Video, FileText, Play, ChevronLeft, MessageCircle, Sparkles, Check } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { motion, AnimatePresence } from "motion/react";
import {
  IhramIllustration,
  TawafIllustration,
  SaiIllustration,
  HalqIllustration,
  PrayerIllustration,
  CompletionIllustration
} from "./illustrations/ManasikIllustrations";

interface ManasikGuideProps {
  onBack?: () => void;
  onNavigate?: (view: string) => void;
}

export function ManasikGuide({ onBack, onNavigate }: ManasikGuideProps) {
  const { t } = useLanguage();
  const [completedSteps, setCompletedSteps] = useState<string[]>([
    "ihram-1",
    "ihram-2",
  ]);
  const [expandedChapter, setExpandedChapter] = useState<string | null>("ihram");

  const chapters = [
    {
      id: "ihram",
      title: "State of Ihram",
      subtitle: "Sacred State of Purity",
      emoji: "👕",
      color: "from-[#8B7FD3] to-[#6B5FBF]",
      bgColor: "bg-[#8B7FD3]/10",
      illustration: IhramIllustration,
      sections: [
        {
          id: "ihram-1",
          title: "Preparation & Intention",
          content:
            "Make ghusl (ritual bath), wear ihram garments (two white sheets for men), and make intention (niyyah) for Hajj or Umrah.",
          resources: ["Video Tutorial", "Checklist"],
          tips: "Trim nails and remove body hair before entering Ihram. Women can wear regular modest clothing.",
        },
        {
          id: "ihram-2",
          title: "Talbiyah Recitation",
          content:
            "Recite: 'Labbayk Allahumma labbayk, labbayk la sharika laka labbayk. Innal hamda wan-ni'mata laka wal-mulk, la sharika lak.'",
          resources: ["Audio Guide", "Translation"],
          tips: "Men should recite loudly, women softly. Repeat frequently throughout your journey.",
        },
        {
          id: "ihram-3",
          title: "Ihram Restrictions",
          content:
            "Avoid cutting hair/nails, using perfume, hunting, intimate relations, and covering head (for men) or face (for women).",
          resources: ["Full List"],
          tips: "Keep unscented soap handy. Be mindful of your actions to maintain the sanctity of Ihram.",
        },
      ],
    },
    {
      id: "tawaf",
      title: "Tawaf (Circling)",
      subtitle: "Circling the House of Allah",
      emoji: "🕋",
      color: "from-[#D4AF37] to-[#C19A6B]",
      bgColor: "bg-[#D4AF37]/10",
      illustration: TawafIllustration,
      sections: [
        {
          id: "tawaf-1",
          title: "Preparation for Tawaf",
          content:
            "Perform wudu. Men uncover right shoulder (Idtiba). Start from Black Stone corner.",
          resources: ["Step-by-Step Guide"],
          tips: "Arrive early if possible. The crowd is thinner during Fajr and late night.",
        },
        {
          id: "tawaf-2",
          title: "The Seven Circuits",
          content:
            "Circle Ka'bah 7 times counterclockwise. Touch/kiss Black Stone or point to it saying 'Bismillahi Allahu Akbar'.",
          resources: ["Video Tutorial"],
          tips: "Keep Kaaba on your left. Make dua in your own language - Allah understands all tongues.",
        },
        {
          id: "tawaf-3",
          title: "Prayer After Tawaf",
          content:
            "Pray 2 rak'ahs behind Maqam Ibrahim if possible, or anywhere in the Masjid.",
          resources: ["Dua Guide"],
          tips: "Drink Zamzam water after prayer. Make dua for your loved ones.",
        },
      ],
    },
    {
      id: "sai",
      title: "Sa'i (Walking)",
      subtitle: "Between Safa and Marwa",
      emoji: "🚶",
      color: "from-[#7FB8C9] to-[#5F98A9]",
      bgColor: "bg-[#7FB8C9]/10",
      illustration: SaiIllustration,
      sections: [
        {
          id: "sai-1",
          title: "Seven Laps of Sa'i",
          content:
            "Walk 7 times between Safa and Marwa hills. Begin at Safa, end at Marwa. Make dua during Sa'i.",
          resources: ["Route Map", "Recommended Duas"],
          tips: "Men should jog between the green lights. Women walk at normal pace. Each lap is about 450m.",
        },
        {
          id: "sai-2",
          title: "Remembering Hajar",
          content:
            "Reflect on Siti Hajar's trust in Allah as she ran between these hills seeking water for baby Ismail.",
          resources: ["Story of Hajar"],
          tips: "This ritual commemorates Hajar's unwavering faith and Allah's mercy.",
        },
      ],
    },
    {
      id: "halq",
      title: "Halq/Taqsir",
      subtitle: "Completing the Rituals",
      emoji: "✂️",
      color: "from-[#4ade80] to-[#22c55e]",
      bgColor: "bg-[#4ade80]/10",
      illustration: HalqIllustration,
      sections: [
        {
          id: "halq-1",
          title: "Shaving or Trimming",
          content:
            "Men should shave their head (Halq - preferred) or trim at least 1 inch of hair (Taqsir). Women trim a fingertip's length of hair.",
          resources: ["Barber Locations"],
          tips: "Halq (complete shaving) earns more reward. Make dua while cutting hair.",
        },
        {
          id: "halq-2",
          title: "Exit from Ihram",
          content:
            "After Halq/Taqsir, most Ihram restrictions are lifted. You can now wear normal clothes and use perfume.",
          resources: ["What's Permitted"],
          tips: "You've completed Umrah! Make dua of gratitude to Allah for this blessing.",
        },
      ],
    },
  ];

  const toggleStep = (stepId: string) => {
    if (completedSteps.includes(stepId)) {
      setCompletedSteps(completedSteps.filter((id) => id !== stepId));
    } else {
      setCompletedSteps([...completedSteps, stepId]);
    }
  };

  const totalSections = chapters.reduce((acc, ch) => acc + ch.sections.length, 0);
  const overallProgress = Math.round((completedSteps.length / totalSections) * 100);
  const isComplete = completedSteps.length === totalSections;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2e3c46] via-[#1a2838] to-[#1a1410] pb-24">
      {/* Animated Header */}
      <div className="relative h-64 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1c2e] via-[#1a2840] to-[#243548]" />
        
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1" fill="#D4AF37" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
              animate={{
                y: [0, -100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
              }}
              style={{
                left: `${20 + i * 15}%`,
                bottom: 0,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 p-6 pt-12">
          {/* Back Button */}
          {onBack && (
            <Button
              onClick={onBack}
              variant="ghost"
              size="icon"
              className="mb-4 text-white hover:bg-white/10 -ml-2"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
          )}
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center text-3xl shadow-lg">
              📖
            </div>
            <div>
              <h1 className="text-white text-2xl mb-1">Manasik Guide</h1>
              <p className="text-white/70 text-sm">Step-by-step Umrah rituals</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-12 relative z-10">
        {/* Overall Progress Card */}
        <AnimatePresence mode="wait">
          {isComplete ? (
            <motion.div
              key="complete"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <Card className="p-6 mb-6 bg-gradient-to-br from-[#4ade80] to-[#22c55e] text-white border-none shadow-2xl rounded-3xl overflow-hidden">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20">
                    <CompletionIllustration />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white text-xl mb-1">🎉 Congratulations!</h3>
                    <p className="text-white/90 text-sm">
                      You've completed all steps. May Allah accept your Umrah!
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="progress"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <Card className="p-6 mb-6 bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] text-white border-none shadow-2xl rounded-3xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-white/80 text-sm mb-1">Your Progress</p>
                    <h3 className="text-white text-xl">{completedSteps.length} of {totalSections} steps</h3>
                  </div>
                  <motion.div 
                    className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-2xl">{overallProgress}%</span>
                  </motion.div>
                </div>
                <Progress value={overallProgress} className="h-3 bg-white/20 [&>div]:bg-white rounded-full" />
                <p className="text-white/90 text-sm mt-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Keep going! Every step brings you closer
                </p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chapters */}
        <div className="space-y-4">
          {chapters.map((chapter, chapterIndex) => {
            const chapterCompleted = chapter.sections.filter((s) =>
              completedSteps.includes(s.id)
            ).length;
            const chapterProgress = Math.round(
              (chapterCompleted / chapter.sections.length) * 100
            );
            const isChapterComplete = chapterCompleted === chapter.sections.length;
            const Illustration = chapter.illustration;

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: chapterIndex * 0.1 }}
              >
                <Card className={`border-none shadow-xl rounded-3xl overflow-hidden ${chapter.bgColor} backdrop-blur-sm`}>
                  <button
                    onClick={() => setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)}
                    className="w-full px-6 py-5 text-left"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      {/* Illustration */}
                      <motion.div 
                        className="w-20 h-20 rounded-2xl bg-white shadow-lg flex-shrink-0 overflow-hidden"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Illustration className="w-full h-full" />
                      </motion.div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-2xl">{chapter.emoji}</span>
                          <h4 className="text-white text-lg">{chapter.title}</h4>
                          {isChapterComplete && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring" }}
                            >
                              <CheckCircle2 className="w-5 h-5 text-[#4ade80]" />
                            </motion.div>
                          )}
                        </div>
                        <p className="text-white/70 text-sm mb-2">{chapter.subtitle}</p>
                        
                        {/* Progress bar */}
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full bg-gradient-to-r ${chapter.color}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${chapterProgress}%` }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                          <span className="text-xs text-white/70 font-medium min-w-[3rem]">
                            {chapterCompleted}/{chapter.sections.length}
                          </span>
                        </div>
                      </div>

                      {/* Expand indicator */}
                      <motion.div
                        animate={{ rotate: expandedChapter === chapter.id ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <svg className="w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {expandedChapter === chapter.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-5 space-y-3">
                          {chapter.sections.map((section, sectionIndex) => {
                            const isCompleted = completedSteps.includes(section.id);
                            return (
                              <motion.div
                                key={section.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: sectionIndex * 0.1 }}
                              >
                                <Card
                                  className={`p-4 border-none transition-all rounded-2xl cursor-pointer ${
                                    isCompleted 
                                      ? "bg-white shadow-lg" 
                                      : "bg-white/50 hover:bg-white/70 hover:shadow-md"
                                  }`}
                                  onClick={() => toggleStep(section.id)}
                                >
                                  <div className="flex items-start gap-4">
                                    {/* Checkbox */}
                                    <motion.div 
                                      className={`w-10 h-10 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                                        isCompleted 
                                          ? `bg-gradient-to-br ${chapter.color} border-transparent` 
                                          : "border-gray-300 bg-white"
                                      }`}
                                      whileHover={{ scale: 1.1 }}
                                      whileTap={{ scale: 0.9 }}
                                    >
                                      <AnimatePresence mode="wait">
                                        {isCompleted ? (
                                          <motion.div
                                            key="checked"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            exit={{ scale: 0 }}
                                          >
                                            <Check className="w-6 h-6 text-white" strokeWidth={3} />
                                          </motion.div>
                                        ) : (
                                          <motion.div
                                            key="unchecked"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            exit={{ scale: 0 }}
                                            className="w-4 h-4 rounded-full border-2 border-gray-400"
                                          />
                                        )}
                                      </AnimatePresence>
                                    </motion.div>

                                    <div className="flex-1">
                                      <h5 className="mb-2 text-[#2D1810] font-medium">{section.title}</h5>
                                      <p className="text-sm text-[#8B7355] mb-3 leading-relaxed">
                                        {section.content}
                                      </p>
                                      
                                      {section.tips && (
                                        <div className="mb-3 p-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                                          <p className="text-xs text-[#8B7355] flex items-start gap-2">
                                            <span className="text-base">💡</span>
                                            <span className="flex-1">{section.tips}</span>
                                          </p>
                                        </div>
                                      )}

                                      <div className="flex flex-wrap gap-2">
                                        {section.resources.map((resource, idx) => (
                                          <Badge
                                            key={idx}
                                            className={`text-xs border px-3 py-1 rounded-full ${
                                              isCompleted
                                                ? `bg-gradient-to-r ${chapter.color} text-white border-transparent`
                                                : "border-[#C19A6B]/30 text-[#C19A6B] bg-white"
                                            }`}
                                          >
                                            {resource.includes("Video") && (
                                              <Video className="w-3 h-3 mr-1" />
                                            )}
                                            {resource.includes("Audio") && (
                                              <Play className="w-3 h-3 mr-1" />
                                            )}
                                            {!resource.includes("Video") &&
                                              !resource.includes("Audio") && (
                                                <FileText className="w-3 h-3 mr-1" />
                                              )}
                                            {resource}
                                          </Badge>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </Card>
                              </motion.div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* AI Buddy CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card 
            className="p-6 mt-6 bg-gradient-to-br from-[#8B7FD3] to-[#6B5FBF] border-none shadow-2xl rounded-3xl cursor-pointer hover:shadow-[0_20px_60px_rgba(139,127,211,0.4)] transition-all active:scale-[0.98]"
            onClick={() => onNavigate?.("ai-buddy")}
          >
            <div className="flex items-center gap-4">
              <motion.div 
                className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center"
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <MessageCircle className="w-8 h-8 text-white" />
              </motion.div>
              <div className="flex-1">
                <h3 className="text-white text-lg mb-1">Need Help? Ask AI Buddy</h3>
                <p className="text-white/80 text-sm">Get answers from Qur'an & Hadith sources</p>
              </div>
              <Sparkles className="w-6 h-6 text-white/60" />
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
