// HomeTab.jsx
import React from 'react';
import { Camera, MessageCircle, BarChart3, Shield } from 'lucide-react';

const FeatureCard = ({ icon, title, description, language }) => (
  <div className="feature-card">
    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-gray-800 mb-2 tracking-tight">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
  </div>
);

const HomeTab = ({ currentTexts, projectInfo, language, setActiveTab }) => {
  return (
    <div className="space-y-8">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 text-white p-6 md:p-12 shadow-xl">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white,transparent_25%),radial-gradient(circle_at_80%_30%,white,transparent_25%),radial-gradient(circle_at_40%_80%,white,transparent_25%)]" />
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-sm">{language === 'hindi' ? 'AI आधारित कृषि सहायता' : 'AI-powered Farming Assistant'}</span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">{currentTexts.title}</h1>
          <p className="mt-3 md:mt-4 text-white/90 text-base md:text-lg">{currentTexts.subtitle}</p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button onClick={() => setActiveTab && setActiveTab('detection')} className="btn-primary w-full sm:w-auto">
              <span className="inline-flex items-center gap-2"><Camera className="h-4 w-4" /> {language === 'hindi' ? 'डिटेक्शन शुरू करें' : 'Start Detection'}</span>
            </button>
            <button onClick={() => setActiveTab && setActiveTab('chatbot')} className="btn-secondary w-full sm:w-auto">
              <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" /> {language === 'hindi' ? 'सहायक से पूछें' : 'Ask Assistant'}</span>
            </button>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
            <div className="bg-white/15 rounded-lg p-3">
              <div className="font-semibold">99.5%</div>
              <div className="text-white/85">{language === 'hindi' ? 'संतुष्टि' : 'Satisfaction'}</div>
            </div>
            <div className="bg-white/15 rounded-lg p-3">
              <div className="font-semibold">10k+</div>
              <div className="text-white/85">{language === 'hindi' ? 'छवियाँ विश्लेषित' : 'Images Analyzed'}</div>
            </div>
            <div className="bg-white/15 rounded-lg p-3">
              <div className="font-semibold">24/7</div>
              <div className="text-white/85">{language === 'hindi' ? 'सहायता' : 'Support'}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 border border-blue-200">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 tracking-tight">
            {language === 'hindi' ? 'किसानों के लिए स्मार्ट समाधान' : 'Smart Solution for Farmers'}
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            {currentTexts.description}
          </p>
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-xl p-6 md:p-8 mb-6 border border-blue-100">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 tracking-tight">Project Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div><strong>Project Name:</strong> {projectInfo.name}</div>
              <div><strong>Programming Language:</strong> {projectInfo.language}</div>
              <div><strong>Specific Diseases:</strong> {projectInfo.diseases.join(', ')}</div>
              <div><strong>Chatbot Features:</strong> {projectInfo.chatbotFeatures.join(', ')}</div>
              <div className="md:col-span-2"><strong>Data Interactivity:</strong> {projectInfo.dataInteractivity.join(', ')}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard
          icon={<Camera className="h-6 w-6 text-blue-600" />}
          title={currentTexts.features.detection}
          description={language === 'hindi' ? 'उन्नत AI तकनीक से तत्काल बीमारी पहचान' : 'Instant disease identification using advanced AI technology'}
          language={language}
        />
        <FeatureCard
          icon={<MessageCircle className="h-6 w-6 text-green-600" />}
          title={currentTexts.features.chat}
          description={language === 'hindi' ? '24/7 उपलब्ध स्मार्ट सहायक' : '24/7 available smart assistant'}
          language={language}
        />
        <FeatureCard
          icon={<BarChart3 className="h-6 w-6 text-teal-600" />}
          title={currentTexts.features.analytics}
          description={language === 'hindi' ? 'विस्तृत डेटा विश्लेषण और रिपोर्ट्स' : 'Detailed data analysis and reports'}
          language={language}
        />
        <FeatureCard
          icon={<Shield className="h-6 w-6 text-purple-600" />}
          title={language === 'hindi' ? 'फसल सुरक्षा' : 'Crop Protection'}
          description={language === 'hindi' ? 'निवारक उपायों की सिफारिश' : 'Preventive measures recommendations'}
          language={language}
        />
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl shadow-xl p-6 md:p-10 border border-blue-100">
        <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center tracking-tight">
          {language === 'hindi' ? 'सहायक विशेषताएं' : 'Assistant Highlights'} ✨
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl mb-2">🌾</div>
            <h4 className="font-semibold text-gray-800 mb-1">
              {language === 'hindi' ? 'विशेषज्ञ फसल देखभाल' : 'Expert Crop Care'}
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              {language === 'hindi' 
                ? 'आपकी फसलों की स्वास्थ्य स्थिति का विश्लेषण करें'
                : 'Analyze your crops health status with precision'}
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl mb-2">🤖</div>
            <h4 className="font-semibold text-gray-800 mb-1">
              {language === 'hindi' ? 'एआई सहायता' : 'AI Assistance'}
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              {language === 'hindi'
                ? '24/7 स्मार्ट कृषि सलाह और समर्थन'
                : '24/7 smart farming advice and support'}
            </p>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold text-gray-800 mb-1">
              {language === 'hindi' ? 'स्मार्ट विश्लेषण' : 'Smart Analytics'}
            </h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              {language === 'hindi'
                ? 'डेटा-संचालित खेती अंतर्दृष्टि'
                : 'Data-driven farming insights'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeTab;
