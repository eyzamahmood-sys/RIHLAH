import { useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { ARLocationGuide } from "./components/ARLocationGuide";
import { ManasikGuide } from "./components/ManasikGuide";
import { AIBuddy } from "./components/AIBuddy";
import { GroupTracking } from "./components/GroupTracking";
import { JourneyKeeper } from "./components/JourneyKeeper";
import { FootprintTracker } from "./components/FootprintTracker";
import { MoreMenu } from "./components/MoreMenu";
import { LearningHubFigma } from "./components/LearningHubFigma";
import { CommunityHub } from "./components/CommunityHub";
import { DuaLibrary } from "./components/DuaLibrary";
import { VisualMap } from "./components/VisualMap";
import { JourneyMap } from "./components/JourneyMap";
import { RihlahHeroes } from "./components/RihlahHeroes";
import { BottomNav } from "./components/BottomNav";
import { SplashScreen } from "./components/SplashScreen";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeView, setActiveView] = useState("dashboard");

  const handleNavigate = (view: string) => {
    setActiveView(view);
  };

  const renderView = () => {
    switch (activeView) {
      case "dashboard":
        return <Dashboard onNavigate={handleNavigate} />;
      case "learning":
        return <LearningHubFigma onNavigate={handleNavigate} />;
      case "ar-guide":
      case "ar-navigation":
        return <ARLocationGuide onBack={() => handleNavigate("dashboard")} />;
      case "manasik":
        return (
          <ManasikGuide
            onBack={() => handleNavigate("learning")}
            onNavigate={handleNavigate}
          />
        );
      case "ai-buddy":
        return <AIBuddy />;
      case "dua-library":
        return (
          <DuaLibrary
            onBack={() => handleNavigate("learning")}
            onNavigate={handleNavigate}
          />
        );
      case "visual-map":
        return (
          <VisualMap
            onBack={() => handleNavigate("learning")}
          />
        );
      case "learn-site":
        return (
          <JourneyMap
            onBack={() => handleNavigate("learning")}
            onNavigate={handleNavigate}
          />
        );
      case "historical-figures":
      case "historical-figures-adam":
      case "historical-figures-ibrahim":
      case "historical-figures-ismail":
      case "historical-figures-hajar":
      case "historical-figures-muhammad":
      case "historical-figures-umar":
      case "historical-figures-abdul-muttalib":
      case "rihlah-heroes":
      case "rihlah-heroes-adam":
      case "rihlah-heroes-ibrahim":
      case "rihlah-heroes-ismail":
      case "rihlah-heroes-hajar":
      case "rihlah-heroes-muhammad":
      case "rihlah-heroes-umar":
      case "rihlah-heroes-abdul-muttalib":
        const figureId = activeView.replace("historical-figures-", "").replace("rihlah-heroes-", "");
        return (
          <RihlahHeroes
            onBack={() => handleNavigate("learning")}
            onNavigate={handleNavigate}
            initialFigure={figureId !== "historical-figures" && figureId !== "rihlah-heroes" ? figureId : undefined}
          />
        );
      case "community":
        return <CommunityHub onNavigate={handleNavigate} />;
      case "group":
        return <GroupTracking />;
      case "journey":
      case "journey-keeper":
        return <JourneyKeeper />;
      case "footprint":
        return <FootprintTracker />;
      case "more":
        return <MoreMenu onNavigate={handleNavigate} />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <ThemeProvider>
      <LanguageProvider>
        {showSplash ? (
          <SplashScreen
            onComplete={() => setShowSplash(false)}
          />
        ) : (
          <div className="min-h-screen bg-background">
            {/* Main Content */}
            <main className="relative">{renderView()}</main>

            {/* Bottom Navigation - Hidden in AR mode */}
            {!["ar-guide", "ar-navigation"].includes(activeView) && (
              <BottomNav
                activeView={activeView}
                onNavigate={handleNavigate}
              />
            )}
          </div>
        )}
      </LanguageProvider>
    </ThemeProvider>
  );
}