import React, { createContext, useContext, useState } from 'react';

export type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Language Selection
    selectLanguage: 'Select Language',
    english: 'English',
    hindi: 'Hindi',
    continue: 'Continue',
    
    // Dashboard
    dashboard: 'Farmer Dashboard',
    welcome: 'Welcome to Smart Agriculture',
    getCropRecommendation: 'Get Crop Recommendation',
    cropPrices: 'Crop Prices',
    recommendationDesc: 'Get AI-powered crop recommendations based on your farm conditions',
    pricesDesc: 'Check current market prices for various crops',
    
    // Form
    farmDetails: 'Farm Details',
    farmDetailsDesc: 'Provide your farm location and soil information',
    state: 'State',
    district: 'District',
    taluka: 'Taluka',
    soilPH: 'Soil pH',
    soilNutrients: 'Soil Nutrients',
    nitrogen: 'Nitrogen (N) %',
    phosphorus: 'Phosphorus (P) %',
    sulphate: 'Sulphate (S) %',
    selectState: 'Select State',
    selectDistrict: 'Select District',
    selectTaluka: 'Select Taluka',
    getRecommendations: 'Get Recommendations',
    
    // States
    'andhra-pradesh': 'Andhra Pradesh',
    'maharashtra': 'Maharashtra',
    'punjab': 'Punjab',
    'karnataka': 'Karnataka',
    'tamil-nadu': 'Tamil Nadu',
    'gujarat': 'Gujarat',
    'rajasthan': 'Rajasthan',
    'uttar-pradesh': 'Uttar Pradesh',
    
    // Crop Prices
    cropName: 'Crop Name',
    pricePerQuintal: 'Price per Quintal (₹)',
    marketTrend: 'Market Trend',
    lastUpdated: 'Last Updated',
    
    // Common
    back: 'Back',
    submit: 'Submit',
    loading: 'Loading...',
  },
  hi: {
    // Language Selection
    selectLanguage: 'भाषा चुनें',
    english: 'अंग्रेजी',
    hindi: 'हिंदी',
    continue: 'जारी रखें',
    
    // Dashboard
    dashboard: 'किसान डैशबोर्ड',
    welcome: 'स्मार्ट कृषि में आपका स्वागत है',
    getCropRecommendation: 'फसल सिफारिश प्राप्त करें',
    cropPrices: 'फसल के दाम',
    recommendationDesc: 'अपनी खेती की स्थिति के आधार पर AI-संचालित फसल सिफारिशें प्राप्त करें',
    pricesDesc: 'विभिन्न फसलों के वर्तमान बाजार भाव देखें',
    
    // Form
    farmDetails: 'खेत का विवरण',
    farmDetailsDesc: 'अपने खेत का स्थान और मिट्टी की जानकारी प्रदान करें',
    state: 'राज्य',
    district: 'जिला',
    taluka: 'तालुका',
    soilPH: 'मिट्टी का pH',
    soilNutrients: 'मिट्टी के पोषक तत्व',
    nitrogen: 'नाइट्रोजन (N) %',
    phosphorus: 'फास्फोरस (P) %',
    sulphate: 'सल्फेट (S) %',
    selectState: 'राज्य चुनें',
    selectDistrict: 'जिला चुनें',
    selectTaluka: 'तालुका चुनें',
    getRecommendations: 'सिफारिशें प्राप्त करें',
    
    // States
    'andhra-pradesh': 'आंध्र प्रदेश',
    'maharashtra': 'महाराष्ट्र',
    'punjab': 'पंजाब',
    'karnataka': 'कर्नाटक',
    'tamil-nadu': 'तमिल नाडु',
    'gujarat': 'गुजरात',
    'rajasthan': 'राजस्थान',
    'uttar-pradesh': 'उत्तर प्रदेश',
    
    // Crop Prices
    cropName: 'फसल का नाम',
    pricePerQuintal: 'मूल्य प्रति क्विंटल (₹)',
    marketTrend: 'बाजार का रुझान',
    lastUpdated: 'अंतिम अपडेट',
    
    // Common
    back: 'वापस',
    submit: 'जमा करें',
    loading: 'लोड हो रहा है...',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};