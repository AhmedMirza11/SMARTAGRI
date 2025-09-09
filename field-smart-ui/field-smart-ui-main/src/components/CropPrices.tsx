import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface CropPrice {
  name: string;
  nameHi: string;
  price: number;
  trend: 'up' | 'down' | 'stable';
  change: number;
  lastUpdated: string;
}

interface CropPricesProps {
  onBack: () => void;
}

const samplePrices: CropPrice[] = [
  {
    name: 'Wheat',
    nameHi: 'गेहूं',
    price: 2250,
    trend: 'up',
    change: 5.2,
    lastUpdated: '2 hours ago'
  },
  {
    name: 'Rice',
    nameHi: 'चावल',
    price: 3150,
    trend: 'up',
    change: 3.8,
    lastUpdated: '1 hour ago'
  },
  {
    name: 'Soybeans',
    nameHi: 'सोयाबीन',
    price: 4800,
    trend: 'down',
    change: -2.1,
    lastUpdated: '3 hours ago'
  },
  {
    name: 'Corn',
    nameHi: 'मक्का',
    price: 1950,
    trend: 'stable',
    change: 0.5,
    lastUpdated: '4 hours ago'
  },
  {
    name: 'Cotton',
    nameHi: 'कपास',
    price: 6200,
    trend: 'up',
    change: 7.3,
    lastUpdated: '2 hours ago'
  },
  {
    name: 'Sugarcane',
    nameHi: 'गन्ना',
    price: 350,
    trend: 'stable',
    change: -0.2,
    lastUpdated: '5 hours ago'
  },
  {
    name: 'Onion',
    nameHi: 'प्याज',
    price: 2800,
    trend: 'down',
    change: -8.5,
    lastUpdated: '1 hour ago'
  },
  {
    name: 'Potato',
    nameHi: 'आलू',
    price: 1600,
    trend: 'up',
    change: 4.1,
    lastUpdated: '3 hours ago'
  }
];

const CropPrices = ({ onBack }: CropPricesProps) => {
  const { t, language } = useLanguage();

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-success" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-destructive" />;
      default: return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getTrendBadgeVariant = (trend: string) => {
    switch (trend) {
      case 'up': return 'bg-success/20 text-success border-success/30';
      case 'down': return 'bg-destructive/20 text-destructive border-destructive/30';
      default: return 'bg-muted/20 text-muted-foreground border-muted/30';
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            onClick={onBack}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('back')}
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t('cropPrices')}</h1>
            <p className="text-muted-foreground">Current market prices for various crops</p>
          </div>
        </div>

        {/* Price Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {samplePrices.map((crop, index) => (
            <Card key={crop.name} className="shadow-soft border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-glow transition-all duration-300">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg font-bold text-foreground">
                      {language === 'hi' ? crop.nameHi : crop.name}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">
                      {language === 'en' ? crop.nameHi : crop.name}
                    </CardDescription>
                  </div>
                  <Badge className={getTrendBadgeVariant(crop.trend)}>
                    {getTrendIcon(crop.trend)}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Price */}
                <div>
                  <div className="text-2xl font-bold text-foreground">
                    ₹{crop.price.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {t('pricePerQuintal')}
                  </div>
                </div>

                {/* Trend */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t('marketTrend')}</span>
                  <div className={`flex items-center gap-1 text-sm font-medium ${getTrendColor(crop.trend)}`}>
                    {getTrendIcon(crop.trend)}
                    {crop.change > 0 ? '+' : ''}{crop.change}%
                  </div>
                </div>

                {/* Last Updated */}
                <div className="pt-2 border-t border-border/50">
                  <div className="text-xs text-muted-foreground">
                    {t('lastUpdated')}: {crop.lastUpdated}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary Section */}
        <Card className="mt-12 shadow-soft border-border/50 bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-foreground">Market Summary</CardTitle>
            <CardDescription>Overall market trends and insights</CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-success/10 rounded-lg border border-success/20">
                <div className="text-2xl font-bold text-success mb-2">5</div>
                <div className="text-sm text-muted-foreground">Crops Trending Up</div>
              </div>
              
              <div className="text-center p-4 bg-destructive/10 rounded-lg border border-destructive/20">
                <div className="text-2xl font-bold text-destructive mb-2">2</div>
                <div className="text-sm text-muted-foreground">Crops Trending Down</div>
              </div>
              
              <div className="text-center p-4 bg-muted/10 rounded-lg border border-muted/20">
                <div className="text-2xl font-bold text-muted-foreground mb-2">1</div>
                <div className="text-sm text-muted-foreground">Crops Stable</div>
              </div>
            </div>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Prices are updated every hour from major agricultural markets across India
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CropPrices;