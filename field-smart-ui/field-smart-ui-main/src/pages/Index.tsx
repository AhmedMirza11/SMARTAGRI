import { useState } from "react";
import LanguageSelection from "@/components/LanguageSelection";
import Dashboard from "@/components/Dashboard";
import SimpleFarmForm from "@/components/SimpleFarmForm";
import CropRecommendations from "@/components/CropRecommendations";
import CropPrices from "@/components/CropPrices";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";

interface FarmData {
  state: string;
  district: string;
  taluka: string;
  soilPH: string;
  nitrogen: string;
  phosphorus: string;
  sulphate: string;
}

type AppState = "language" | "dashboard" | "form" | "results" | "prices";

const Index = () => {
  const [currentState, setCurrentState] = useState<AppState>("language");
  const [farmData, setFarmData] = useState<FarmData | null>(null);
  const { toast } = useToast();

  const handleLanguageSelected = () => {
    setCurrentState("dashboard");
  };

  const handleGetRecommendation = () => {
    setCurrentState("form");
  };

  const handleViewPrices = () => {
    setCurrentState("prices");
  };

  const handleFormSubmit = (data: FarmData) => {
    setFarmData(data);
    setCurrentState("results");
    
    toast({
      title: "Analysis Complete! 🌱",
      description: "Your personalized crop recommendations are ready.",
    });
  };

  const handleBackToDashboard = () => {
    setCurrentState("dashboard");
    setFarmData(null);
  };

  const handleNewRecommendation = () => {
    setCurrentState("form");
    setFarmData(null);
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        {currentState === "language" && (
          <LanguageSelection onLanguageSelected={handleLanguageSelected} />
        )}
        
        {currentState === "dashboard" && (
          <Dashboard 
            onGetRecommendation={handleGetRecommendation}
            onViewPrices={handleViewPrices}
          />
        )}
        
        {currentState === "form" && (
          <SimpleFarmForm 
            onSubmit={handleFormSubmit}
            onBack={handleBackToDashboard}
          />
        )}
        
        {currentState === "results" && farmData && (
          <CropRecommendations 
            recommendations={[]}
            onNewRecommendation={handleNewRecommendation}
          />
        )}
        
        {currentState === "prices" && (
          <CropPrices onBack={handleBackToDashboard} />
        )}
      </div>
    </LanguageProvider>
  );
};

export default Index;
