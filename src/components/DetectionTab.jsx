// DetectionTab.jsx
import React, { useState } from 'react';
import { Upload } from 'lucide-react';

const DetectionTab = ({ currentTexts, language, selectedImage, detectionResult, handleImageUpload, fileInputRef }) => {
  const [isDragging, setIsDragging] = useState(false);

  const onDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      // forward File object to the handler (App.jsx accepts File or input event)
      handleImageUpload(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center tracking-tight">
          {language === 'hindi' ? 'बीमारी पहचान सिस्टम' : 'Disease Detection System'}
        </h2>
        <p className="text-center text-gray-500 mb-6">
          {language === 'hindi' ? 'पत्ती की फोटो अपलोड करें या यहां खींचकर छोड़ें' : 'Upload a leaf photo or drag & drop it here'}
        </p>
        
        <div
          className={`dropzone mb-6 ${isDragging ? 'dropzone-active' : ''}`}
          onDragOver={onDragOver}
          onDragEnter={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
          <Upload className="h-12 w-12 text-blue-400 mx-auto mb-4" />
          <p className="text-gray-600 mb-2">
            {language === 'hindi' ? 'पौधे की पत्ती की तस्वीर अपलोड करें' : 'Upload an image of the plant leaf'}
          </p>
          <p className="text-xs text-gray-400 mb-4">JPG, PNG • {language === 'hindi' ? 'अच्छी रोशनी में साफ तस्वीर' : 'Clear photo in good lighting'}</p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn-primary"
          >
            {language === 'hindi' ? 'अपलोड करें' : 'Upload'}
          </button>
        </div>

        {!selectedImage && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
            <div className="chip">
              <div className="font-medium">{language === 'hindi' ? 'स्पष्ट तस्वीर' : 'Clear Image'}</div>
              <div className="text-xs text-gray-600">{language === 'hindi' ? 'धुंधली तस्वीरों से बचें' : 'Avoid blurry photos'}</div>
            </div>
            <div className="chip">
              <div className="font-medium">{language === 'hindi' ? 'पर्याप्त रोशनी' : 'Good Lighting'}</div>
              <div className="text-xs text-gray-600">{language === 'हिंदी' ? 'प्राकृतिक रोशनी बेहतर' : 'Natural light works best'}</div>
            </div>
            <div className="chip">
              <div className="font-medium">{language === 'hindi' ? 'पत्ती पर फोकस' : 'Focus on Leaf'}</div>
              <div className="text-xs text-gray-600">{language === 'hindi' ? 'क्षतिग्रस्त क्षेत्र दिखाएँ' : 'Show affected areas'}</div>
            </div>
          </div>
        )}

        {selectedImage && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 tracking-tight">{language === 'hindi' ? 'अपलोड की गई तस्वीर' : 'Uploaded Image'}</h3>
              <div className="rounded-xl border-2 border-blue-200 shadow overflow-hidden">
                <img src={selectedImage} alt="Uploaded plant" className="w-full h-64 object-cover" />
              </div>
              <div className="mt-2 text-xs text-gray-500">{language === 'hindi' ? 'यदि परिणाम गलत हों तो दूसरी तस्वीर आज़माएं' : 'If results seem off, try another angle or image.'}</div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 tracking-tight">{language === 'hindi' ? 'पहचान परिणाम' : 'Detection Results'}</h3>
              {detectionResult ? (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-4 rounded-lg border border-blue-100">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium">{language === 'hindi' ? 'निदान:' : 'Diagnosis:'}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${detectionResult.disease === 'Healthy' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{detectionResult.disease}</span>
                    </div>
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="font-medium">{language === 'hindi' ? 'विश्वास:' : 'Confidence:'}</span>
                        <span className="font-bold text-blue-700">{detectionResult.confidence}%</span>
                      </div>
                      <div className="h-2 bg-blue-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-teal-500" style={{ width: `${detectionResult.confidence}%` }}></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-4 text-sm">
                      <span className="font-medium">{language === 'hindi' ? 'गंभीरता:' : 'Severity:'}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${detectionResult.severity === 'High' ? 'bg-red-100 text-red-700' : detectionResult.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{detectionResult.severity}</span>
                    </div>
                    <div className="card p-3 rounded border border-blue-100">
                      <h4 className="font-medium mb-2">{language === 'hindi' ? 'सिफारिशें:' : 'Recommendations:'}</h4>
                      <p className="text-sm text-gray-700">{detectionResult.recommendations}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-200 border-t-blue-600"></div>
                  <span className="ml-3 text-gray-600 text-sm">{language === 'hindi' ? 'विश्लेषण हो रहा है...' : 'Analyzing...'}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetectionTab;

