import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-agriculture.jpg";

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Modern agriculture with technology" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-75" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-6 inline-block px-4 py-2 bg-primary/20 backdrop-blur-sm rounded-full border border-primary/30">
          <span className="text-primary-foreground font-medium">🌱 AI-Powered Agriculture</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
          Smart Crop Recommendations for
          <span className="block bg-gradient-primary bg-clip-text text-transparent">
            Modern Farmers
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Harness the power of AI to get personalized crop recommendations based on your soil, climate, and farming conditions. Maximize yield and optimize your harvest.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            onClick={onGetStarted}
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold shadow-glow transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            Get Crop Recommendations
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 px-8 py-6 text-lg font-semibold backdrop-blur-sm"
          >
            Learn More
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-foreground mb-2">50K+</div>
            <div className="text-primary-foreground/80">Farmers Trust Us</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-foreground mb-2">85%</div>
            <div className="text-primary-foreground/80">Yield Improvement</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-foreground mb-2">200+</div>
            <div className="text-primary-foreground/80">Crop Varieties</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;