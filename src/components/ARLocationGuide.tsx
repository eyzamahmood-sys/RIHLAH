import { useLanguage } from "../contexts/LanguageContext";
import { AR360View } from "./AR360View";

interface ARLocationGuideProps {
  onBack?: () => void;
}

export function ARLocationGuide({ onBack }: ARLocationGuideProps) {
  const { t } = useLanguage();

  // Directly show AR 360° view - no landing page
  return <AR360View onClose={onBack || (() => {})} />;
}