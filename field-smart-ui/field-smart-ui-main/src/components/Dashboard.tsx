import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sprout, TrendingUp, Languages, ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface DashboardProps {
  onGetRecommendation: () => void;
  onViewPrices: () => void;
}

const Dashboard = ({ onGetRecommendation, onViewPrices }: DashboardProps) => {
  const { t, language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Sprout className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">{t('dashboard')}</h1>
                <p className="text-sm text-muted-foreground">Smart Agriculture AI</p>
              </div>
            </div>
            
            <Button
              onClick={toggleLanguage}
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Languages className="w-4 h-4" />
              {language === 'en' ? 'हिंदी' : 'English'}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/30">
            <Sprout className="w-4 h-4 mr-2" />
            AI-Powered Agriculture
          </Badge>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            {t('welcome')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get personalized crop recommendations and check market prices to make informed farming decisions
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Get Crop Recommendation */}
          <Card className="group hover:shadow-glow transition-all duration-300 cursor-pointer border-border/50 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Sprout className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                {t('getCropRecommendation')}
              </CardTitle>
              <CardDescription className="text-base">
                {t('recommendationDesc')}
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Based on:</span>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Location</Badge>
                    <Badge variant="secondary">Soil Analysis</Badge>
                    <Badge variant="secondary">AI Analysis</Badge>
                  </div>
                </div>
                
                <Button 
                  onClick={onGetRecommendation}
                  className="w-full group-hover:bg-primary/90 transition-all duration-300"
                  size="lg"
                >
                  Start Analysis
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Crop Prices */}
          <Card className="group hover:shadow-glow transition-all duration-300 cursor-pointer border-border/50 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-warning/20 transition-colors">
                <TrendingUp className="w-6 h-6 text-warning" />
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">
                {t('cropPrices')}
              </CardTitle>
              <CardDescription className="text-base">
                {t('pricesDesc')}
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Updated:</span>
                  <Badge variant="outline" className="text-success border-success/30">
                    Live Prices
                  </Badge>
                </div>
                
                <Button 
                  onClick={onViewPrices}
                  variant="outline"
                  className="w-full group-hover:bg-warning group-hover:text-warning-foreground group-hover:border-warning transition-all duration-300"
                  size="lg"
                >
                  View Market Prices
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">50K+</div>
            <div className="text-muted-foreground">Active Farmers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-success mb-2">85%</div>
            <div className="text-muted-foreground">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-warning mb-2">200+</div>
            <div className="text-muted-foreground">Crop Varieties</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;