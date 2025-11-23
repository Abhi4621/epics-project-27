// App.jsx
import React, { useState, useRef, useEffect } from 'react';

// Data and Constants
import { PROJECT_INFO, diseaseData, regionData, texts, diseaseDatabase } from './constants';

// Child Components
import Header from './components/Header';
import Navigation from './components/Navigation';
import HomeTab from './components/HomeTab';
import DetectionTab from './components/DetectionTab';
import ChatbotTab from './components/ChatbotTab';
import AnalyticsTab from './components/AnalyticsTab';
import Footer from './components/Footer';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [language, setLanguage] = useState('english');
  const [isDark, setIsDark] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'नमस्ते! मैं आपकी फसल की बीमारियों की पहचान में मदद कर सकता हूं। / Hello! I can help you identify crop diseases.', timestamp: new Date() }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [detectionResult, setDetectionResult] = useState(null);
  const fileInputRef = useRef(null);

  const detectDisease = (imageFile) => {
    // Simulating API call
    setTimeout(() => {
      const diseases = ['Leaf Blight', 'Powdery Mildew', 'Healthy', 'Bacterial Spot', 'Rust'];
      const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
      const confidence = Math.floor(Math.random() * 30) + 70;
      
      setDetectionResult({
        disease: randomDisease,
        confidence: confidence,
        severity: randomDisease === 'Healthy' ? 'None' : ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
        recommendations: randomDisease === 'Healthy' 
          ? 'Your plant looks healthy! Continue current care routine.'
          : `Treatment needed for ${randomDisease}. Apply appropriate fungicide and monitor closely.`
      });
    }, 2000);
  };

  const handleImageUpload = (eventOrFile) => {
    // Accept either a native input change event or a File object (for drag-drop)
    const file = eventOrFile?.target?.files?.[0] ?? (eventOrFile instanceof File ? eventOrFile : null);
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
        setDetectionResult(null); // Clear previous results
        detectDisease(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = { type: 'user', text: chatInput, timestamp: new Date() };
    setChatMessages(prev => [...prev, userMessage]);

    // add a placeholder bot message while waiting for response
    const botPlaceholder = { type: 'bot', text: 'Typing...', timestamp: new Date(), pending: true };
    setChatMessages(prev => [...prev, botPlaceholder]);

    try {
      // Change the URL if your backend runs on a different host/port
      const res = await fetch('http://localhost:3000/api/v1/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: chatInput })
      });

      const json = await res.json();
      const aiText = json.reply || 'Sorry, no response from assistant.';

      setChatMessages(prev => {
        const withoutPlaceholder = prev.filter(m => !(m.type === 'bot' && m.pending));
        return [...withoutPlaceholder, { type: 'bot', text: aiText, timestamp: new Date() }];
      });
    } catch (err) {
      console.error('Chat request failed', err);
      setChatMessages(prev => {
        const withoutPlaceholder = prev.filter(m => !(m.type === 'bot' && m.pending));
        return [...withoutPlaceholder, { type: 'bot', text: 'Error contacting AI assistant.', timestamp: new Date() }];
      });
    } finally {
      setChatInput('');
    }
  };

  const currentTexts = texts[language];

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'detection':
        return <DetectionTab 
          currentTexts={currentTexts}
          language={language}
          selectedImage={selectedImage}
          detectionResult={detectionResult}
          handleImageUpload={handleImageUpload}
          fileInputRef={fileInputRef}
        />;
      case 'chatbot':
        return <ChatbotTab 
          currentTexts={currentTexts}
          language={language}
          chatMessages={chatMessages}
          chatInput={chatInput}
          setChatInput={setChatInput}
          handleChatSubmit={handleChatSubmit}
        />;
      case 'analytics':
        return <AnalyticsTab 
          currentTexts={currentTexts}
          language={language}
          diseaseData={diseaseData}
          regionData={regionData}
        />;
      case 'home':
      default:
        return <HomeTab 
          currentTexts={currentTexts} 
          projectInfo={PROJECT_INFO} 
          language={language} 
          setActiveTab={setActiveTab} 
        />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-teal-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
      <Header 
        currentTexts={currentTexts}
        language={language}
        setLanguage={setLanguage}
        isDark={isDark}
        toggleTheme={() => setIsDark((d) => !d)}
      />
      <Navigation 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentTexts={currentTexts}
      />
      <main className="container mx-auto px-4 py-8">
        {renderTabContent()}
      </main>
      <Footer currentTexts={currentTexts} />
    </div>
  );
};

export default App;
