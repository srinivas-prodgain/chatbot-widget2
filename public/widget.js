(function () {
    'use strict';

    // Configuration
    const WIDGET_CONFIG = {
        // Default configuration - can be overridden by customer
        primaryColor: '#2563eb',
        position: 'bottom-right',
        offsetX: 20,
        offsetY: 20,
        widgetUrl: 'http://localhost:3000', // Will be your actual domain in production
        customerId: null,
        zIndex: 9999
    };

    // Widget state
    let isInitialized = false;
    let isOpen = false;
    let widgetContainer = null;
    let chatButton = null;
    let chatIframe = null;

    // Initialize the widget
    function initWidget(config = {}) {
        if (isInitialized) return;

        // Merge custom config with defaults
        Object.assign(WIDGET_CONFIG, config);

        createWidgetContainer();
        createChatButton();
        setupEventListeners();

        isInitialized = true;
        console.log('Chatbot widget initialized');
    }

    // Create the main widget container
    function createWidgetContainer() {
        widgetContainer = document.createElement('div');
        widgetContainer.id = 'chatbot-widget-container';
        widgetContainer.style.cssText = `
      position: fixed;
      ${getPositionStyles()}
      z-index: ${WIDGET_CONFIG.zIndex};
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      pointer-events: none;
    `;
        document.body.appendChild(widgetContainer);
    }

    // Create the floating chat button
    function createChatButton() {
        chatButton = document.createElement('div');
        chatButton.id = 'chatbot-widget-button';
        chatButton.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    `;

        chatButton.style.cssText = `
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background-color: ${WIDGET_CONFIG.primaryColor};
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transition: all 0.3s ease;
      pointer-events: auto;
      border: none;
      outline: none;
    `;

        // Hover effects
        chatButton.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.1)';
            this.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.25)';
        });

        chatButton.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        });

        chatButton.addEventListener('click', toggleChat);
        widgetContainer.appendChild(chatButton);
    }

    // Create and show the chat iframe
    function createChatIframe() {
        chatIframe = document.createElement('iframe');
        chatIframe.id = 'chatbot-widget-iframe';

        const iframeUrl = `${WIDGET_CONFIG.widgetUrl}/?` +
            `customerId=${WIDGET_CONFIG.customerId || 'demo'}&` +
            `primaryColor=${encodeURIComponent(WIDGET_CONFIG.primaryColor)}`;

        chatIframe.src = iframeUrl;
        chatIframe.style.cssText = `
      width: 380px;
      height: 600px;
      max-height: 90vh;
      max-width: 90vw;
      border: none;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
      background: white;
      position: absolute;
      bottom: 80px;
      right: 0;
      opacity: 0;
      transform: translateY(20px) scale(0.95);
      transition: all 0.3s ease;
      pointer-events: auto;
      overflow: hidden;
    `;

        // Handle mobile responsiveness
        if (window.innerWidth <= 480) {
            chatIframe.style.cssText += `
        width: calc(100vw - 20px);
        height: calc(100vh - 100px);
        bottom: 80px;
        right: 10px;
        left: 10px;
        margin: 0 auto;
      `;
        }

        widgetContainer.appendChild(chatIframe);

        // Animate in
        setTimeout(() => {
            chatIframe.style.opacity = '1';
            chatIframe.style.transform = 'translateY(0) scale(1)';
        }, 10);
    }

    // Toggle chat window
    function toggleChat() {
        if (isOpen) {
            closeChat();
        } else {
            openChat();
        }
    }

    // Open chat window
    function openChat() {
        if (!chatIframe) {
            createChatIframe();
        }

        isOpen = true;
        chatButton.style.display = 'none';

        // Send message to iframe that it's been opened
        setTimeout(() => {
            sendMessageToIframe({ type: 'WIDGET_OPENED' });
        }, 100);
    }

    // Close chat window
    function closeChat() {
        if (chatIframe) {
            chatIframe.style.opacity = '0';
            chatIframe.style.transform = 'translateY(20px) scale(0.95)';

            setTimeout(() => {
                if (chatIframe && chatIframe.parentNode) {
                    chatIframe.parentNode.removeChild(chatIframe);
                    chatIframe = null;
                }
            }, 300);
        }

        isOpen = false;
        chatButton.style.display = 'flex';
    }

    // Get position styles based on configuration
    function getPositionStyles() {
        const { position, offsetX, offsetY } = WIDGET_CONFIG;

        switch (position) {
            case 'bottom-left':
                return `bottom: ${offsetY}px; left: ${offsetX}px;`;
            case 'bottom-right':
            default:
                return `bottom: ${offsetY}px; right: ${offsetX}px;`;
            case 'top-left':
                return `top: ${offsetY}px; left: ${offsetX}px;`;
            case 'top-right':
                return `top: ${offsetY}px; right: ${offsetX}px;`;
        }
    }

    // Send message to iframe
    function sendMessageToIframe(message) {
        if (chatIframe && chatIframe.contentWindow) {
            chatIframe.contentWindow.postMessage(message, '*');
        }
    }

    // Setup event listeners
    function setupEventListeners() {
        // Listen for messages from iframe
        window.addEventListener('message', function (event) {
            // In production, verify origin for security
            // if (event.origin !== WIDGET_CONFIG.widgetUrl) return;

            const { type, data } = event.data || {};

            switch (type) {
                case 'CLOSE_WIDGET':
                    closeChat();
                    break;
                case 'WIDGET_READY':
                    console.log('Chatbot widget is ready');
                    break;
            }
        });

        // Handle window resize for mobile responsiveness
        window.addEventListener('resize', function () {
            if (chatIframe && window.innerWidth <= 480) {
                chatIframe.style.cssText += `
          width: calc(100vw - 20px);
          height: calc(100vh - 100px);
          bottom: 80px;
          right: 10px;
          left: 10px;
        `;
            } else if (chatIframe) {
                chatIframe.style.width = '380px';
                chatIframe.style.height = '600px';
                chatIframe.style.left = 'auto';
            }
        });

        // Handle escape key to close widget
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && isOpen) {
                closeChat();
            }
        });
    }

    // Public API
    window.ChatbotWidget = {
        init: initWidget,
        open: openChat,
        close: closeChat,
        toggle: toggleChat,
        isOpen: () => isOpen,
        configure: (config) => {
            Object.assign(WIDGET_CONFIG, config);
            if (isInitialized) {
                console.warn('Widget already initialized. Some configuration changes may require reinitialization.');
            }
        }
    };

    // Auto-initialize if configuration is provided
    if (window.chatbotWidgetConfig) {
        initWidget(window.chatbotWidgetConfig);
    }

})();
