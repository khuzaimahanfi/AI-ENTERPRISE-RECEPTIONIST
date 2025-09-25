import React, { useState } from 'react';

const FreeTrial = () => {
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Hello! Thank you for calling. How can I help you today?'
    },
    {
      id: 2,
      sender: 'user',
      text: "Hi, I'd like to book an appointment."
    },
    {
      id: 3,
      sender: 'ai',
      text: 'Of course. Who am I speaking with?'
    }
  ]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const newMessage = {
        id: chatMessages.length + 1,
        sender: 'user',
        text: message
      };
      setChatMessages([...chatMessages, newMessage]);
      setMessage('');
      
      // Simulate AI response after a short delay
      setTimeout(() => {
        const aiResponse = {
          id: chatMessages.length + 2,
          sender: 'ai',
          text: 'Thank you for your message. I understand you want to book an appointment. Let me help you with that.'
        };
        setChatMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  const copyCode = () => {
    const code = `const axios = require('axios');
const apiKey = 'YOUR_API_KEY';
const apiUrl = 'https://api.aireceptionist.com/v1/call';
const handleCall = async (phoneNumber) => {
  try {
    const response = await axios.post(apiUrl, {
      phoneNumber,
    }, {
      headers: {
        'Authorization': \`Bearer \${apiKey}\`,
        'Content-Type': 'application/json',
      },
    });
    console.log('Call initiated:', response.data);
  } catch (error) {
    console.error('Error initiating call:', error);
  }
};
handleCall('+1234567890');`;
    
    navigator.clipboard.writeText(code);
  };

  return (
    <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Code Integration Section */}
          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Integrate in minutes</h2>
              <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
                Our API is designed for simplicity. Get started with just a few lines of code.
              </p>
            </div>
            <div className="bg-gray-800 rounded-xl shadow-lg">
              <div className="flex items-center justify-between px-4 py-2 border-b border-gray-700">
                <span className="text-xs font-medium text-gray-400">Node.js - API Example</span>
                <button 
                  onClick={copyCode}
                  className="flex items-center space-x-1 text-xs text-gray-400 hover:text-white transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">content_copy</span>
                  <span>Copy</span>
                </button>
              </div>
              <div className="p-4">
                <pre className="text-sm text-gray-300 overflow-x-auto">
                  <code className="language-javascript">
                    <span className="text-purple-400">const</span> axios = <span className="text-green-400">require</span>(<span className="text-yellow-400">'axios'</span>);{'\n'}
                    <span className="text-purple-400">const</span> apiKey = <span className="text-yellow-400">'YOUR_API_KEY'</span>;{'\n'}
                    <span className="text-purple-400">const</span> apiUrl = <span className="text-yellow-400">'https://api.aireceptionist.com/v1/call'</span>;{'\n'}
                    <span className="text-purple-400">const</span> <span className="text-blue-400">handleCall</span> = <span className="text-purple-400">async</span> (phoneNumber) =&gt; {'{'}{'\n'}
                    {'  '}<span className="text-purple-400">try</span> {'{'}{'\n'}
                    {'    '}<span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> axios.post(apiUrl, {'{'}{'\n'}
                    {'      '}phoneNumber,{'\n'}
                    {'    '}{'}'}, {'{'}{'\n'}
                    {'      '}headers: {'{'}{'\n'}
                    {'        '}<span className="text-yellow-400">'Authorization'</span>: <span className="text-yellow-400">`Bearer <span className="text-red-400">${'{'}apiKey{'}'}</span>`</span>,{'\n'}
                    {'        '}<span className="text-yellow-400">'Content-Type'</span>: <span className="text-yellow-400">'application/json'</span>,{'\n'}
                    {'      '}{'}'},{'\n'}
                    {'    '}{'}'});{'\n'}
                    {'    '}<span className="text-green-400">console</span>.log(<span className="text-yellow-400">'Call initiated:'</span>, response.data);{'\n'}
                    {'  '}{'}'} <span className="text-purple-400">catch</span> (error) {'{'}{'\n'}
                    {'    '}<span className="text-green-400">console</span>.error(<span className="text-yellow-400">'Error initiating call:'</span>, error);{'\n'}
                    {'  '}{'}'}{'\n'}
                    {'}'};{'\n'}
                    <span className="text-blue-400">handleCall</span>(<span className="text-yellow-400">'+1234567890'</span>);
                  </code>
                </pre>
              </div>
            </div>
          </div>

          {/* Demo Section */}
          <div className="space-y-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Try the Demo</h2>
              <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
                Interact with our AI receptionist right here, right now.
              </p>
            </div>
            <div className="bg-white dark:bg-background-dark rounded-xl shadow-lg w-full max-w-md mx-auto">
              <div className="flex flex-col h-[500px]">
                {/* Chat Header */}
                <div className="bg-primary text-white p-4 rounded-t-xl flex items-center justify-between">
                  <h3 className="font-bold text-lg">AI Receptionist Demo</h3>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                      {msg.sender === 'ai' && (
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                          AI
                        </div>
                      )}
                      <div className={`p-3 rounded-lg max-w-xs ${
                        msg.sender === 'ai' 
                          ? 'bg-gray-200 dark:bg-gray-700' 
                          : 'bg-primary text-white'
                      }`}>
                        <p className="text-sm">{msg.text}</p>
                      </div>
                      {msg.sender === 'user' && (
                        <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center text-gray-800 dark:text-white font-bold">
                          You
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Chat Input */}
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <form onSubmit={handleSendMessage} className="relative">
                    <input 
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full pr-12 pl-4 py-2 rounded-full bg-background-light dark:bg-gray-800 border border-gray-300 dark:border-gray-600 focus:ring-primary focus:border-primary placeholder-gray-500 dark:placeholder-gray-400" 
                      placeholder="Type your message..." 
                    />
                    <button 
                      type="submit"
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-primary text-white hover:bg-primary/90"
                    >
                      <span className="material-symbols-outlined">send</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default FreeTrial;