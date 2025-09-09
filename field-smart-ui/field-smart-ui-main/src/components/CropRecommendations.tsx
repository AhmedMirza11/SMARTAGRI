import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sprout, TrendingUp, Clock, DollarSign, Droplet, Sun } from "lucide-react";

interface Crop {
  name: string;
  confidence: number;
  expectedYield: string;
  growingTime: string;
  profitPotential: string;
  waterRequirement: string;
  sunRequirement: string;
  difficulty: "Easy" | "Medium" | "Hard";
  benefits: string[];
  tips: string[];
}

interface CropRecommendationsProps {
  recommendations: Crop[];
  onNewRecommendation: () => void;
}

const mockRecommendations: Crop[] = [
  {
    name: "Wheat",
    confidence: 95,
    expectedYield: "4-6 tons/hectare",
    growingTime: "4-6 months",
    profitPotential: "High",
    waterRequirement: "Moderate",
    sunRequirement: "Full Sun",
    difficulty: "Easy",
    benefits: [
      "Stable market demand",
      "Government support programs",
      "Good storage capacity",
      "Multiple varieties available"
    ],
    tips: [
      "Plant during optimal sowing window",
      "Use quality seeds for better yield",
      "Monitor for pest control",
      "Apply fertilizer at right time"
    ]
  },
  {
    name: "Soybeans",
    confidence: 88,
    expectedYield: "2.5-3.5 tons/hectare",
    growingTime: "3-4 months",
    profitPotential: "Very High",
    waterRequirement: "Moderate",
    sunRequirement: "Full Sun",
    difficulty: "Medium",
    benefits: [
      "High protein content",
      "Export market potential",
      "Nitrogen fixation for soil",
      "Multiple processing options"
    ],
    tips: [
      "Ensure proper drainage",
      "Use rhizobium inoculation",
      "Control weeds early",
      "Harvest at right moisture"
    ]
  },
  {
    name: "Corn",
    confidence: 82,
    expectedYield: "8-12 tons/hectare",
    growingTime: "3-5 months",
    profitPotential: "High",
    waterRequirement: "High",
    sunRequirement: "Full Sun",
    difficulty: "Medium",
    benefits: [
      "High yield potential",
      "Multiple market uses",
      "Good mechanization support",
      "Steady demand from industry"
    ],
    tips: [
      "Ensure adequate water supply",
      "Plant in well-drained soil",
      "Use hybrid varieties",
      "Apply nitrogen in split doses"
    ]
  }
];

const CropRecommendations = ({ onNewRecommendation }: CropRecommendationsProps) => {
  const recommendations = mockRecommendations;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-success/20 text-success border-success/30";
      case "Medium": return "bg-warning/20 text-warning border-warning/30";
      case "Hard": return "bg-destructive/20 text-destructive border-destructive/30";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-success";
    if (confidence >= 80) return "text-warning";
    return "text-muted-foreground";
  };

  return (
    <section className="py-20 px-4 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block mb-4 px-4 py-2 bg-primary/10 backdrop-blur-sm rounded-full border border-primary/20">
            <span className="text-primary font-medium flex items-center gap-2">
              <Sprout className="w-4 h-4" />
              AI Analysis Complete
            </span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Your Personalized Crop Recommendations
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Based on your farm conditions, here are our AI-powered recommendations ranked by suitability and profit potential.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {recommendations.map((crop, index) => (
            <Card key={crop.name} className="relative overflow-hidden shadow-soft border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-glow transition-all duration-300 group">
              {/* Rank Badge */}
              <div className="absolute top-4 right-4 z-10">
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                  #{index + 1} Recommended
                </Badge>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground mb-2">
                      {crop.name}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <span className={`font-semibold ${getConfidenceColor(crop.confidence)}`}>
                        {crop.confidence}% Match
                      </span>
                      <Badge className={getDifficultyColor(crop.difficulty)}>
                        {crop.difficulty}
                      </Badge>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-success" />
                      <span className="text-sm text-muted-foreground">Expected Yield</span>
                    </div>
                    <p className="font-semibold text-foreground">{crop.expectedYield}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">Growing Time</span>
                    </div>
                    <p className="font-semibold text-foreground">{crop.growingTime}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-warning" />
                      <span className="text-sm text-muted-foreground">Profit Potential</span>
                    </div>
                    <p className="font-semibold text-foreground">{crop.profitPotential}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Droplet className="w-4 h-4 text-blue-500" />
                      <span className="text-sm text-muted-foreground">Water Needs</span>
                    </div>
                    <p className="font-semibold text-foreground">{crop.waterRequirement}</p>
                  </div>
                </div>

                {/* Benefits */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Key Benefits</h4>
                  <ul className="space-y-2">
                    {crop.benefits.slice(0, 3).map((benefit, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Success Tips */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Success Tips</h4>
                  <ul className="space-y-2">
                    {crop.tips.slice(0, 2).map((tip, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                >
                  View Detailed Guide
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={onNewRecommendation}
              variant="outline"
              size="lg"
              className="px-8 py-6 text-lg font-semibold"
            >
              Get New Recommendations
            </Button>
            <Button 
              size="lg"
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 px-8 py-6 text-lg font-semibold"
            >
              Download Full Report
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Recommendations based on AI analysis of your specific farm conditions
          </p>
        </div>
      </div>
    </section>
  );
};

export default CropRecommendations;