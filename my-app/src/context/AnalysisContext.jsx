import { createContext, useContext, useState } from 'react';

const AnalysisContext = createContext();

export const useAnalysis = () => {
  return useContext(AnalysisContext);
};

export const AnalysisProvider = ({ children }) => {
  const [analysisData, setAnalysisData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const updateAnalysisData = (data) => {
    setAnalysisData(data);
  };

  const setAnalyzing = (analyzing) => {
    setIsAnalyzing(analyzing);
  };

  const value = {
    analysisData,
    updateAnalysisData,
    isAnalyzing,
    setAnalyzing,
  };

  return (
    <AnalysisContext.Provider value={value}>
      {children}
    </AnalysisContext.Provider>
  );
};
