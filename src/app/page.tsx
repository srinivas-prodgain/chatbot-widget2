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

      // Auto-open in embedded mode (always show chat interface)
      setIsOpen(true);

      // Send ready message to parent window
      window.parent.postMessage({ type: 'WIDGET_READY' }, '*');

      // Listen for messages from parent window
      const handleMessage = (event: MessageEvent) => {
        const { type, data } = event.data || {};

        switch (type) {
          case 'WIDGET_OPENED':
            setPage("home");
            break;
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

  const handleClose = () => {
    if (isEmbedded) {
      // EMBEDDED MODE - Send close message to parent window
      window.parent.postMessage({ type: 'CLOSE_WIDGET' }, '*');
    } else {
      // DEVELOPMENT MODE - Local state management
      setIsOpen(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
  };

  // EMBEDDED MODE - Always show chat interface, iframe-optimized layout
  if (isEmbedded) {
    return (
      <div className="w-full h-screen bg-white flex flex-col overflow-hidden">
        {/* Header */}
        <div
          className="flex items-center justify-between p-4 border-b border-gray-200 flex-shrink-0 shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${config.primaryColor} 0%, ${config.primaryColor}dd 100%)`,
          }}
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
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
              className="p-2 hover:bg-white/20 rounded-lg text-white transition-all duration-200 hover:scale-105"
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
    <div className="relative w-full h-full">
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
        <div className="w-full h-full rounded-xl bg-slate-50 shadow-lg flex flex-col">
          {/* Header */}
          <div
            className="flex items-center justify-between p-4 border-b border-gray-200 shadow-sm rounded-t-xl"
            style={{
              background: `linear-gradient(135deg, ${config.primaryColor} 0%, ${config.primaryColor}dd 100%)`,
            }}
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">Chat Support</h3>
                <p className="text-white/80 text-xs">Online • Ready to help</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-white/20 rounded-lg text-white transition-all duration-200 hover:scale-105"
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
