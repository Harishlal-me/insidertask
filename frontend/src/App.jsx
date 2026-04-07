import React, { useState, useRef } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import ChatInput from './components/ChatInput';
import AboutArea from './components/AboutArea';
import ProjectsArea from './components/ProjectsArea';
import DomainsArea from './components/DomainsArea';
import JoinArea from './components/JoinArea';
import { streamMessageFromBot } from './api';
import { Menu, Trash2, StopCircle } from 'lucide-react';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const abortControllerRef = useRef(null);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsLoading(false);
      setMessages((prev) => prev.map(msg => {
        if (msg.isStreaming) {
          return { ...msg, isStreaming: false };
        }
        return msg;
      }));
    }
  };

  const handleSendMessage = async (text) => {
    if (!text.trim() || isLoading) return;

    setActiveTab('chat');
    const userMessage = { sender: 'user', text };
    const botMessageId = Date.now().toString(); 
    
    setMessages((prev) => [
      ...prev, 
      userMessage,
      { id: botMessageId, sender: 'bot', text: '', isStreaming: true }
    ]);
    
    setIsLoading(true);
    abortControllerRef.current = new AbortController();

    try {
      await streamMessageFromBot(text, 
        (token) => {
          setMessages((prev) => prev.map(msg => {
            if (msg.id === botMessageId) {
              return { ...msg, text: msg.text + token };
            }
            return msg;
          }));
        }, 
        (errorMsg) => {
          setMessages((prev) => prev.map(msg => {
            if (msg.id === botMessageId) {
              return { ...msg, text: msg.text ? msg.text : "Something went wrong while connecting to the server.", isStreaming: false, error: true };
            }
            return msg;
          }));
          setIsLoading(false);
        },
        () => {
          setMessages((prev) => prev.map(msg => {
            if (msg.id === botMessageId) {
              return { ...msg, isStreaming: false };
            }
            return msg;
          }));
          setIsLoading(false);
        },
        abortControllerRef.current.signal
      );
    } catch (error) {
      if (error.name !== 'AbortError') {
        setIsLoading(false);
      }
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear the conversation?")) {
      handleStop();
      setMessages([]);
    }
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'about': return <AboutArea />;
      case 'projects': return <ProjectsArea />;
      case 'domains': return <DomainsArea />;
      case 'join': return <JoinArea />;
      case 'chat':
      default:
        return (
          <>
            <div className="flex-1 overflow-hidden flex flex-col mt-0 md:mt-0 pt-16 md:pt-0">
              <ChatArea 
                messages={messages} 
                isLoading={isLoading} 
                onSendMessage={handleSendMessage} 
              />
            </div>
            <div className="bg-gradient-to-t from-gray-950 via-gray-950 to-transparent pt-4 z-10 relative">
              {isLoading && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20">
                  <button onClick={handleStop} className="flex items-center gap-2 px-4 py-2 bg-gray-900 border border-gray-700 rounded-full text-gray-300 hover:text-white hover:bg-gray-800 shadow-xl transition-all">
                    <StopCircle size={16} className="text-red-400" />
                    <span className="text-sm font-medium">Stop generating</span>
                  </button>
                </div>
              )}
              <ChatInput 
                onSendMessage={handleSendMessage} 
                isLoading={isLoading} 
              />
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#0b0d14] text-gray-100 overflow-hidden font-sans relative">
      {/* Background layer for global noise */}
      <div className="absolute inset-0 z-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% -20%, #172033 0%, rgba(11, 13, 20, 1) 50%)' }} />
      <div className="z-10 flex w-full h-full">
        <Sidebar 
          isOpen={isSidebarOpen} 
          toggleSidebar={toggleSidebar} 
          onNewChat={() => { setActiveTab('chat'); }} 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        
        <main className="flex-1 flex flex-col relative h-full max-w-full overflow-hidden">
          <header className="md:hidden flex items-center justify-between p-4 border-b border-gray-800 bg-[#0b0d14]/80 backdrop-blur-md z-20 absolute top-0 w-full">
            <button 
              onClick={toggleSidebar}
              className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Menu size={20} />
            </button>
            <div className="font-semibold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
              SRM Insider
            </div>
            <div className="w-9 h-9"></div>
          </header>

          {activeTab === 'chat' && messages.length > 0 && (
            <div className="hidden md:flex justify-end p-4 absolute top-0 w-full z-10 pointer-events-none">
              <button 
                onClick={handleClearChat}
                className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-400 bg-[#0f111a]/80 backdrop-blur-lg border border-gray-800 rounded-lg hover:text-red-400 hover:border-red-900 hover:bg-red-950/30 transition-all opacity-50 hover:opacity-100"
              >
                <Trash2 size={16} />
                Clear Chat
              </button>
            </div>
          )}

          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;
