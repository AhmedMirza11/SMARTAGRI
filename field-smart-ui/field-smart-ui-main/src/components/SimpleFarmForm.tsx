import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, MapPin, TestTube } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface FarmData {
  state: string;
  district: string;
  taluka: string;
  soilPH: string;
  nitrogen: string;
  phosphorus: string;
  sulphate: string;
}

interface SimpleFarmFormProps {
  onSubmit: (data: FarmData) => void;
  onBack: () => void;
}

const SimpleFarmForm = ({ onSubmit, onBack }: SimpleFarmFormProps) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<FarmData>({
    state: "",
    district: "",
    taluka: "",
    soilPH: "",
    nitrogen: "",
    phosphorus: "",
    sulphate: "",
  });

  const states = [
    { value: 'andhra-pradesh', label: t('andhra-pradesh') },
    { value: 'maharashtra', label: t('maharashtra') },
    { value: 'punjab', label: t('punjab') },
    { value: 'karnataka', label: t('karnataka') },
    { value: 'tamil-nadu', label: t('tamil-nadu') },
    { value: 'gujarat', label: t('gujarat') },
    { value: 'rajasthan', label: t('rajasthan') },
    { value: 'uttar-pradesh', label: t('uttar-pradesh') },
  ];

  const districts = {
    'maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Aurangabad', 'Solapur'],
    'punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda'],
    'karnataka': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore', 'Belgaum'],
    'andhra-pradesh': ['Hyderabad', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore'],
    'tamil-nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Salem', 'Tirunelveli'],
    'gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar'],
    'rajasthan': ['Jaipur', 'Jodhpur', 'Kota', 'Ajmer', 'Udaipur'],
    'uttar-pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi', 'Meerut'],
  };

  const talukas = {
    'Mumbai': ['Andheri', 'Borivali', 'Kurla', 'Malad'],
    'Pune': ['Haveli', 'Mulshi', 'Maval', 'Bhor'],
    'Ludhiana': ['Ludhiana-1', 'Ludhiana-2', 'Samrala', 'Khanna'],
    'Bangalore': ['Bangalore North', 'Bangalore South', 'Anekal', 'Hoskote'],
  };

  const handleInputChange = (field: keyof FarmData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Reset dependent fields when parent field changes
    if (field === 'state') {
      setFormData(prev => ({ ...prev, district: '', taluka: '' }));
    }
    if (field === 'district') {
      setFormData(prev => ({ ...prev, taluka: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const availableDistricts = formData.state ? districts[formData.state as keyof typeof districts] || [] : [];
  const availableTalukas = formData.district ? talukas[formData.district as keyof typeof talukas] || [] : [];

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-3xl mx-auto px-4">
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
            <h1 className="text-2xl font-bold text-foreground">{t('farmDetails')}</h1>
            <p className="text-muted-foreground">{t('farmDetailsDesc')}</p>
          </div>
        </div>

        <Card className="shadow-soft border-border/50 bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <TestTube className="w-5 h-5 text-primary" />
              {t('farmDetails')}
            </CardTitle>
            <CardDescription>
              Please provide your farm location and soil information for accurate recommendations
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Location Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Location Details</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="state">{t('state')} *</Label>
                    <Select value={formData.state} onValueChange={(value) => handleInputChange("state", value)}>
                      <SelectTrigger className="bg-input/50 border-border">
                        <SelectValue placeholder={t('selectState')} />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        {states.map((state) => (
                          <SelectItem key={state.value} value={state.value}>
                            {state.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="district">{t('district')} *</Label>
                    <Select 
                      value={formData.district} 
                      onValueChange={(value) => handleInputChange("district", value)}
                      disabled={!formData.state}
                    >
                      <SelectTrigger className="bg-input/50 border-border">
                        <SelectValue placeholder={t('selectDistrict')} />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        {availableDistricts.map((district) => (
                          <SelectItem key={district} value={district}>
                            {district}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="taluka">{t('taluka')} *</Label>
                    <Select 
                      value={formData.taluka} 
                      onValueChange={(value) => handleInputChange("taluka", value)}
                      disabled={!formData.district}
                    >
                      <SelectTrigger className="bg-input/50 border-border">
                        <SelectValue placeholder={t('selectTaluka')} />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        {availableTalukas.map((taluka) => (
                          <SelectItem key={taluka} value={taluka}>
                            {taluka}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Soil Analysis Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <TestTube className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Soil Analysis</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="soilPH">{t('soilPH')} *</Label>
                    <Input
                      id="soilPH"
                      type="number"
                      step="0.1"
                      min="0"
                      max="14"
                      placeholder="e.g., 6.5"
                      value={formData.soilPH}
                      onChange={(e) => handleInputChange("soilPH", e.target.value)}
                      required
                      className="bg-input/50 border-border focus:ring-primary"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium text-foreground">{t('soilNutrients')}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nitrogen">{t('nitrogen')} *</Label>
                      <Input
                        id="nitrogen"
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        placeholder="e.g., 1.2"
                        value={formData.nitrogen}
                        onChange={(e) => handleInputChange("nitrogen", e.target.value)}
                        required
                        className="bg-input/50 border-border focus:ring-primary"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phosphorus">{t('phosphorus')} *</Label>
                      <Input
                        id="phosphorus"
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        placeholder="e.g., 0.8"
                        value={formData.phosphorus}
                        onChange={(e) => handleInputChange("phosphorus", e.target.value)}
                        required
                        className="bg-input/50 border-border focus:ring-primary"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="sulphate">{t('sulphate')} *</Label>
                      <Input
                        id="sulphate"
                        type="number"
                        step="0.01"
                        min="0"
                        max="100"
                        placeholder="e.g., 0.5"
                        value={formData.sulphate}
                        onChange={(e) => handleInputChange("sulphate", e.target.value)}
                        required
                        className="bg-input/50 border-border focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Button 
                type="submit" 
                size="lg"
                className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300 text-primary-foreground font-semibold py-6 text-lg"
              >
                {t('getRecommendations')}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SimpleFarmForm;