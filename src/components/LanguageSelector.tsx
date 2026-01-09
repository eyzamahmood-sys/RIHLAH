import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Check, Globe } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  const languages = [
    { code: 'en' as const, name: 'English', nativeName: 'English', flag: '🇬🇧' },
    { code: 'ms' as const, name: 'Malay', nativeName: 'Bahasa Melayu', flag: '🇲🇾' },
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C19A6B] to-[#B8956A] flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="text-foreground">{t.common.language}</h4>
              <p className="text-sm text-muted-foreground">
                {language === 'en' ? 'English' : 'Bahasa Melayu'}
              </p>
            </div>
          </div>
          <svg className="w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </DialogTrigger>
      
      <DialogContent className="bg-card border-border rounded-3xl max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            {t.common.language}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Choose your preferred language for the app
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-3 mt-4">
          {languages.map((lang) => (
            <Card
              key={lang.code}
              className={`p-4 cursor-pointer transition-all rounded-2xl ${
                language === lang.code
                  ? 'bg-gradient-to-br from-[#2D1810] to-[#4A2F1F] dark:from-[#D4AF37] dark:to-[#C19A6B] text-white shadow-lg'
                  : 'bg-muted hover:bg-muted/70'
              }`}
              onClick={() => setLanguage(lang.code)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{lang.flag}</span>
                  <div>
                    <h4 className={language === lang.code ? 'text-white' : 'text-foreground'}>
                      {lang.nativeName}
                    </h4>
                    <p className={`text-sm ${language === lang.code ? 'text-white/70' : 'text-muted-foreground'}`}>
                      {lang.name}
                    </p>
                  </div>
                </div>
                {language === lang.code && (
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
