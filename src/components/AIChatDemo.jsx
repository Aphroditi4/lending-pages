import React, { useState, useEffect } from 'react';

const AIChatDemo = () => {
  const [messages, setMessages] = useState([]);
  const [currentTypingText, setCurrentTypingText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showPercentage, setShowPercentage] = useState(false);

  const resumeFileName = "john_smith_resume.pdf";
  
  const userMessage = {
    type: 'user',
    content: 'Analyze this resume for our open positions',
    hasFile: true,
    fileName: resumeFileName
  };

  const aiResponseText = `Analysis Complete

Best Match: Technical Lead
Leadership experience with 8+ engineers
Strong architecture and mentorship skills
Excellent cultural fit

Alternative Positions:
• Senior Backend Engineer (92% match)
• Cloud Architect (87% match)
• Solutions Architect (85% match)

Recommendation: Fast-track interview process
Expected Success Rate: Very High
Retention Likelihood: 18-24 months`;

  useEffect(() => {
    let interval;
    let charIndex = 0;

    const startAnimation = () => {
      // Reset everything
      setMessages([]);
      setCurrentTypingText('');
      setIsTyping(false);
      setShowPercentage(false);
      charIndex = 0;

      // Show user message after 1 second
      setTimeout(() => {
        setMessages([userMessage]);
        
        // Start typing AI response after 2 seconds
        setTimeout(() => {
          setIsTyping(true);
          setShowPercentage(true);
          
          // Use setInterval for consistent typing speed
          interval = setInterval(() => {
            if (charIndex < aiResponseText.length) {
              charIndex += 2;
              setCurrentTypingText(aiResponseText.substring(0, charIndex));
            } else {
              // Finish typing
              clearInterval(interval);
              setIsTyping(false);
              setMessages([userMessage, { 
                type: 'assistant', 
                content: aiResponseText,
                percentage: 95 
              }]);
              setCurrentTypingText('');
              setShowPercentage(false);
              
              // Restart animation after 10 seconds (longer delay to view complete response)
              setTimeout(() => {
                startAnimation();
              }, 10000);
            }
          }, 25); // Smooth 25ms intervals
        }, 2000);
      }, 1000);
    };

    startAnimation();

    return () => {
      if (interval) clearInterval(interval);
    };
  }, []);

  const CircleProgress = ({ percentage, animated = false }) => {
    const radius = 32;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="flex justify-center mb-3">
        <div className="relative">
          <svg className="w-20 h-20 transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="40"
              cy="40"
              r={radius}
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              className="text-gray-300"
            />
            {/* Progress circle */}
            <circle
              cx="40"
              cy="40"
              r={radius}
              stroke="currentColor"
              strokeWidth="6"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={animated ? circumference : strokeDashoffset}
              className="text-green-500 transition-all duration-1500 ease-out"
              style={{
                strokeDashoffset: animated ? strokeDashoffset : strokeDashoffset
              }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-xl font-bold text-gray-800">{percentage}%</div>
              <div className="text-[8px] text-gray-500 uppercase">Match</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="bg-white bg-opacity-90 backdrop-blur-md rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
        {/* Chat Header */}
        <div className="bg-white px-4 py-3 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src="/vite.svg" alt="AI" className="w-8 h-8" />
              <div>
                <h3 className="text-sm font-semibold text-gray-800">TalentAI Assistant</h3>
                <p className="text-xs text-gray-500">Resume Analysis Demo</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-500">Live</span>
            </div>
          </div>
        </div>

        {/* Chat Messages - Fixed height to prevent layout shift */}
        <div 
          className="bg-gray-50 bg-opacity-80 p-3"
          style={{ 
            height: '550px',
            overflowY: 'auto'
          }}
        >
          <div className="space-y-2">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
                <div className={`max-w-[85%]`}>
                  
                  {message.hasFile && (
                    <div className="mb-1.5 inline-block">
                      <div className="inline-flex items-center space-x-1.5 bg-gray-100 bg-opacity-90 rounded-md px-2 py-1 border border-gray-300">
                        <svg className="w-3 h-3 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span className="text-[10px] text-gray-700">{message.fileName}</span>
                        <span className="text-[9px] text-gray-500">2.4 MB</span>
                      </div>
                    </div>
                  )}
                  
                  <div className={`rounded-lg px-3 py-2 ${
                    message.type === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white text-gray-800 border border-gray-300'
                  }`}>
                    {message.type === 'assistant' && message.percentage ? (
                      <div>
                        <CircleProgress percentage={message.percentage} animated={true} />
                        <div className="text-xs leading-relaxed whitespace-pre-wrap break-words text-gray-700">
                          {message.content}
                        </div>
                      </div>
                    ) : (
                      <div className="text-xs leading-relaxed whitespace-pre-wrap break-words">
                        {message.content}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start animate-fadeIn">
                <div className="max-w-[85%]">
                  <div className="bg-white text-gray-800 rounded-lg px-3 py-2 border border-gray-300">
                    <div>
                      {showPercentage && (
                        <CircleProgress percentage={95} animated={false} />
                      )}
                      <div className="text-xs leading-relaxed whitespace-pre-wrap break-words text-gray-200">
                        {currentTypingText}
                        {currentTypingText && <span className="inline-block w-0.5 h-3 bg-blue-500 ml-0.5 animate-pulse align-middle"></span>}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default AIChatDemo;