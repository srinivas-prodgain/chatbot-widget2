"use client";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Section from "../components/Section";
import { MessageCircle, X } from "lucide-react";

export default function Page() {
  const [page, setPage] = useState("home");
  const [isOpen, setIsOpen] = useState(false);
  const [isEmbedded, setIsEmbedded] = useState(false);
  const [config, setConfig] = useState({
    primaryColor: '#2563eb',
    customerId: 'demo'
  });

  useEffect(() => {
    // Detect if we're running inside an iframe
    const embedded = window !== window.parent;
    setIsEmbedded(embedded);

    if (embedded) {
      // EMBEDDED MODE - Running inside iframe
      // Parse URL parameters for configuration
      const urlParams = new URLSearchParams(window.location.search);
      const newConfig = {
        primaryColor: urlParams.get('primaryColor') || '#2563eb',
        customerId: urlParams.get('customerId') || 'demo'
      };
      setConfig(newConfig);

      // Initialize the parent window's chat_bot element styling
      updateParentChatBotStyling(false);

      // Listen for messages from parent window (if any)
      const handleMessage = (event: MessageEvent) => {
        const { type, data } = event.data || {};
        switch (type) {
          case 'UPDATE_CONFIG':
            if (data) {
              setConfig(prev => ({ ...prev, ...data }));
            }
            break;
        }
      };

      window.addEventListener('message', handleMessage);
      return () => window.removeEventListener('message', handleMessage);
    }
  }, []);

  // Function to update parent window's chat_bot element styling
  const updateParentChatBotStyling = (open: boolean) => {
    if (!isEmbedded) return;

    try {
      const parentDoc = window.parent.document;
      const chatBotElement = parentDoc.getElementById('chat_bot');

      if (chatBotElement) {
        if (open) {
          // Open state - show as chatbot widget
          Object.assign(chatBotElement.style, {
            width: '350px',
            height: '500px',
            borderRadius: '12px',
            background: 'white',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
            overflow: 'scroll',
            cursor: 'default',
            transition: 'all 0.3s ease'
          });

          // Mobile responsive adjustments
          if (window.parent.innerWidth <= 768) {
            Object.assign(chatBotElement.style, {
              width: '320px',
              height: '450px'
            });
          }
          if (window.parent.innerWidth <= 480) {
            Object.assign(chatBotElement.style, {
              width: 'calc(100vw - 20px)',
              height: '70vh',
              left: '10px',
              right: '10px'
            });
          }
        } else {
          // Closed state - show as small circle
          Object.assign(chatBotElement.style, {
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${config.primaryColor} 0%, ${config.primaryColor}dd 100%)`,
            boxShadow: `0 4px 20px ${config.primaryColor}66`,
            cursor: 'pointer',
            overflow: 'visible',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          });

          // Mobile responsive adjustments
          if (window.parent.innerWidth <= 480) {
            Object.assign(chatBotElement.style, {
              width: '50px',
              height: '50px',
              left: 'auto',
              right: '15px'
            });
          }

          // Add click event listener to open the chat
          const handleClick = () => {
            setIsOpen(true);
            updateParentChatBotStyling(true);
            chatBotElement.removeEventListener('click', handleClick);
          };
          chatBotElement.addEventListener('click', handleClick);
        }
      }
    } catch (error) {
      console.log('Cannot access parent document (CORS or same-origin policy)');
    }
  };

  // Update parent styling when isOpen changes
  useEffect(() => {
    if (isEmbedded) {
      updateParentChatBotStyling(isOpen);
    }
  }, [isOpen, isEmbedded, config.primaryColor]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleOpen = () => {
    setIsOpen(true);
  };

  // EMBEDDED MODE - Show either circle or chat interface based on isOpen state
  if (isEmbedded) {
    if (!isOpen) {
      // CLOSED STATE - Show chat icon in the center of the circle
      return (
        <div className="w-full h-full fixed bottom-0 right-0 flex items-center justify-center" onClick={handleOpen}>
          <MessageCircle className="w-6 h-6 text-white" />
        </div>
      );
    }

    // OPEN STATE - Show full chat interface
    return (
      <div className="w-[350px] h-[500px] bg-dark-800 flex flex-col overflow-hidden">
        {/* Header */}
        <div
          className="flex items-center justify-between p-4 border-b border-dark-600 flex-shrink-0 shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${config.primaryColor} 0%, ${config.primaryColor}dd 100%)`,
          }}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-dark-800/30 rounded-lg backdrop-blur-sm">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Chat Support</h3>
              <p className="text-white/80 text-xs">Online • Ready to help</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleClose}
              className="p-2 hover:bg-dark-800/30 rounded-lg text-white transition-all duration-200 hover:scale-105"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col min-h-0">
          <Section page={page} />
          <Navbar
            active={page}
            onChange={setPage}
            primaryColor={config.primaryColor}
          />
        </div>
      </div>
    );
  }

  // DEVELOPMENT MODE - Regular full-page layout with floating button
  return (
    <div className="absolute  bg-blue-500">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={handleOpen}
          className="absolute bottom-4 right-4 w-12 h-12 rounded-full text-white flex items-center justify-center shadow-md hover:opacity-90 transition-all"
          style={{ backgroundColor: config.primaryColor }}
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-full h-full rounded-xl bg-dark-800 shadow-2xl flex flex-col border border-dark-600">
          {/* Header */}
          <div
            className="flex items-center justify-between p-4 border-b border-dark-600 shadow-sm rounded-t-xl"
            style={{
              background: `linear-gradient(135deg, ${config.primaryColor} 0%, ${config.primaryColor}dd 100%)`,
            }}
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-dark-800/30 rounded-lg backdrop-blur-sm">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Chat Support</h3>
                <p className="text-white/80 text-xs">Online • Ready to help</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-dark-800/30 rounded-lg text-white transition-all duration-200 hover:scale-105"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col">
            <Section page={page} />
            <Navbar
              active={page}
              onChange={setPage}
              primaryColor={config.primaryColor}
            />
          </div>
        </div>
      )}
    </div>
  );
}
