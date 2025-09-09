import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Thermometer, Droplet, Layers } from "lucide-react";

interface FarmConditions {
  location: string;
  farmSize: string;
  soilType: string;
  climateZone: string;
  rainfall: string;
  temperature: string;
  previousCrops: string;
  irrigationSystem: string;
  budget: string;
  experience: string;
}

interface FarmConditionsFormProps {
  onSubmit: (conditions: FarmConditions) => void;
}

const FarmConditionsForm = ({ onSubmit }: FarmConditionsFormProps) => {
  const [conditions, setConditions] = useState<FarmConditions>({
    location: "",
    farmSize: "",
    soilType: "",
    climateZone: "",
    rainfall: "",
    temperature: "",
    previousCrops: "",
    irrigationSystem: "",
    budget: "",
    experience: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(conditions);
  };

  const handleInputChange = (field: keyof FarmConditions, value: string) => {
    setConditions(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Tell Us About Your Farm
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Provide details about your farming conditions and we'll use AI to recommend the best crops for your success.
          </p>
        </div>

        <Card className="shadow-soft border-border/50 bg-card/80 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <Layers className="w-6 h-6 text-primary" />
              Farm Conditions Assessment
            </CardTitle>
            <CardDescription>
              All information helps our AI provide more accurate recommendations
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Location & Size */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="location" className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Location
                  </Label>
                  <Input
                    id="location"
                    placeholder="e.g., Punjab, India or Iowa, USA"
                    value={conditions.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    required
                    className="bg-input/50 border-border focus:ring-primary"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="farmSize">Farm Size</Label>
                  <Select value={conditions.farmSize} onValueChange={(value) => handleInputChange("farmSize", value)}>
                    <SelectTrigger className="bg-input/50 border-border">
                      <SelectValue placeholder="Select farm size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="small">Small (1-10 acres)</SelectItem>
                      <SelectItem value="medium">Medium (10-50 acres)</SelectItem>
                      <SelectItem value="large">Large (50-200 acres)</SelectItem>
                      <SelectItem value="xlarge">Extra Large (200+ acres)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Soil & Climate */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="soilType">Soil Type</Label>
                  <Select value={conditions.soilType} onValueChange={(value) => handleInputChange("soilType", value)}>
                    <SelectTrigger className="bg-input/50 border-border">
                      <SelectValue placeholder="Select soil type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="clay">Clay</SelectItem>
                      <SelectItem value="sandy">Sandy</SelectItem>
                      <SelectItem value="loam">Loam</SelectItem>
                      <SelectItem value="silt">Silt</SelectItem>
                      <SelectItem value="mixed">Mixed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="climateZone">Climate Zone</Label>
                  <Select value={conditions.climateZone} onValueChange={(value) => handleInputChange("climateZone", value)}>
                    <SelectTrigger className="bg-input/50 border-border">
                      <SelectValue placeholder="Select climate zone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tropical">Tropical</SelectItem>
                      <SelectItem value="subtropical">Subtropical</SelectItem>
                      <SelectItem value="temperate">Temperate</SelectItem>
                      <SelectItem value="arid">Arid</SelectItem>
                      <SelectItem value="semi-arid">Semi-Arid</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Weather Conditions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="rainfall" className="flex items-center gap-2">
                    <Droplet className="w-4 h-4 text-primary" />
                    Annual Rainfall
                  </Label>
                  <Select value={conditions.rainfall} onValueChange={(value) => handleInputChange("rainfall", value)}>
                    <SelectTrigger className="bg-input/50 border-border">
                      <SelectValue placeholder="Select rainfall range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low (0-500mm)</SelectItem>
                      <SelectItem value="moderate">Moderate (500-1000mm)</SelectItem>
                      <SelectItem value="high">High (1000-1500mm)</SelectItem>
                      <SelectItem value="very-high">Very High (1500mm+)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="temperature" className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-primary" />
                    Temperature Range
                  </Label>
                  <Select value={conditions.temperature} onValueChange={(value) => handleInputChange("temperature", value)}>
                    <SelectTrigger className="bg-input/50 border-border">
                      <SelectValue placeholder="Select temperature range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cold">Cold (0-15°C)</SelectItem>
                      <SelectItem value="mild">Mild (15-25°C)</SelectItem>
                      <SelectItem value="warm">Warm (25-35°C)</SelectItem>
                      <SelectItem value="hot">Hot (35°C+)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Irrigation & Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="irrigationSystem">Irrigation System</Label>
                  <Select value={conditions.irrigationSystem} onValueChange={(value) => handleInputChange("irrigationSystem", value)}>
                    <SelectTrigger className="bg-input/50 border-border">
                      <SelectValue placeholder="Select irrigation type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rain-fed">Rain-fed</SelectItem>
                      <SelectItem value="drip">Drip Irrigation</SelectItem>
                      <SelectItem value="sprinkler">Sprinkler System</SelectItem>
                      <SelectItem value="flood">Flood Irrigation</SelectItem>
                      <SelectItem value="mixed">Mixed Systems</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="budget">Investment Budget</Label>
                  <Select value={conditions.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                    <SelectTrigger className="bg-input/50 border-border">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low Budget</SelectItem>
                      <SelectItem value="moderate">Moderate Budget</SelectItem>
                      <SelectItem value="high">High Budget</SelectItem>
                      <SelectItem value="premium">Premium Investment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Experience & Previous Crops */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="experience">Farming Experience</Label>
                  <Select value={conditions.experience} onValueChange={(value) => handleInputChange("experience", value)}>
                    <SelectTrigger className="bg-input/50 border-border">
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner (0-2 years)</SelectItem>
                      <SelectItem value="intermediate">Intermediate (2-5 years)</SelectItem>
                      <SelectItem value="experienced">Experienced (5-10 years)</SelectItem>
                      <SelectItem value="expert">Expert (10+ years)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="previousCrops">Previous Crops (Optional)</Label>
                  <Textarea
                    id="previousCrops"
                    placeholder="e.g., Rice, Wheat, Corn..."
                    value={conditions.previousCrops}
                    onChange={(e) => handleInputChange("previousCrops", e.target.value)}
                    className="bg-input/50 border-border focus:ring-primary resize-none"
                    rows={3}
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                size="lg"
                className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 text-primary-foreground font-semibold py-6 text-lg"
              >
                Get AI Crop Recommendations
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FarmConditionsForm;