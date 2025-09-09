import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Languages } from "lucide-react";
import { useLanguage, Language } from "@/contexts/LanguageContext";

interface LanguageSelectionProps {
  onLanguageSelected: () => void;
}

const LanguageSelection = ({ onLanguageSelected }: LanguageSelectionProps) => {
  const { language, setLanguage, t } = useLanguage();

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    onLanguageSelected();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-soft border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="mb-4 inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mx-auto">
            <Languages className="w-8 h-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold text-foreground">
            {t('selectLanguage')}
          </CardTitle>
          <CardDescription>
            Choose your preferred language / अपनी पसंदीदा भाषा चुनें
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <Button
            onClick={() => handleLanguageSelect('en')}
            variant={language === 'en' ? 'default' : 'outline'}
            size="lg"
            className="w-full justify-start text-left py-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🇺🇸</span>
              <div>
                <div className="font-semibold">English</div>
                <div className="text-sm text-muted-foreground">Continue in English</div>
              </div>
            </div>
          </Button>

          <Button
            onClick={() => handleLanguageSelect('hi')}
            variant={language === 'hi' ? 'default' : 'outline'}
            size="lg"
            className="w-full justify-start text-left py-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">🇮🇳</span>
              <div>
                <div className="font-semibold">हिंदी</div>
                <div className="text-sm text-muted-foreground">हिंदी में जारी रखें</div>
              </div>
            </div>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default LanguageSelection;