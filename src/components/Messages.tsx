import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Send, MoreHorizontal, ArrowLeft } from "lucide-react";

type Message = {
    id: string;
    text: string;
    isBot: boolean;
    timestamp: Date;
    avatar?: string;
};

const Messages: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputText, setInputText] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [showConversation, setShowConversation] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async () => {
        if (!inputText.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            isBot: false,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputText("");
        setIsTyping(true);

        // Simulate bot response
        setTimeout(() => {
            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: "Thanks for your message! I'm here to help you with any questions you might have.",
                isBot: true,
                timestamp: new Date(),
                avatar: "fin"
            };

            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1500);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
    };

    const startConversation = () => {
        setShowConversation(true);
        if (messages.length === 0) {
            const welcomeMessage: Message = {
                id: "1",
                text: "Hi 👋 I'm Fin, here to help if you need anything!",
                isBot: true,
                timestamp: new Date(),
                avatar: "fin"
            };
            setMessages([welcomeMessage]);
        }
    };

    if (showConversation) {
        return (
            <div className="flex-1 flex flex-col h-full bg-dark-800 text-white">
                {/* Chat Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-dark-600/50 bg-dark-700/50">
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={() => setShowConversation(false)}
                            className="p-1 hover:bg-dark-600/50 rounded-lg transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-400" />
                        </button>
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 rounded-full overflow-hidden">
                                <Image
                                    src="/fin-logo.svg"
                                    alt="Fin AI"
                                    width={32}
                                    height={32}
                                    className="w-full h-full"
                                />
                            </div>
                            <span className="text-white font-medium">Fin</span>
                        </div>
                    </div>
                    <button className="p-1 hover:bg-dark-600/50 rounded-lg transition-colors">
                        <MoreHorizontal className="w-5 h-5 text-gray-400" />
                    </button>
                </div>

                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${message.isBot ? "justify-start" : "justify-end"} animate-fadeIn`}
                        >
                            <div className={`flex items-start space-x-2 max-w-[85%] ${message.isBot ? "" : "flex-row-reverse space-x-reverse"}`}>
                                {/* Avatar */}
                                {message.isBot && (
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden">
                                        <Image
                                            src="/fin-logo.svg"
                                            alt="Fin AI"
                                            width={32}
                                            height={32}
                                            className="w-full h-full"
                                        />
                                    </div>
                                )}

                                {/* Message Bubble */}
                                <div className="flex flex-col space-y-1">
                                    <div className={`px-4 py-3 rounded-2xl ${message.isBot
                                        ? "bg-dark-700 text-white border border-dark-600/50"
                                        : "bg-primary-500 text-white"
                                        } ${message.isBot ? "rounded-bl-sm" : "rounded-br-sm"}`}>
                                        <p className="text-sm leading-relaxed">{message.text}</p>
                                    </div>

                                    {/* Timestamp */}
                                    <div className={`text-xs text-gray-500 ${message.isBot ? "text-left" : "text-right"
                                        }`}>
                                        {message.isBot ? "Fin.ai" : "You"} • {formatTime(message.timestamp)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                        <div className="flex justify-start animate-fadeIn">
                            <div className="flex items-start space-x-2 max-w-[85%]">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden">
                                    <Image
                                        src="/fin-logo.svg"
                                        alt="Fin AI"
                                        width={32}
                                        height={32}
                                        className="w-full h-full"
                                    />
                                </div>
                                <div className="bg-dark-700 border border-dark-600/50 rounded-2xl rounded-bl-sm px-4 py-3">
                                    <div className="flex space-x-1">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions */}
                <div className="px-4 py-2">
                    <div className="flex justify-center">
                        <button className="bg-dark-700 border border-dark-600/50 rounded-full px-4 py-2 text-sm text-gray-300 hover:bg-dark-600/50 hover:border-primary-500/30 transition-colors">
                            Ask a question
                        </button>
                    </div>
                </div>

                {/* Input Area */}
                <div className="px-4 py-3 border-t border-dark-600/50 bg-dark-700/30">
                    <div className="flex items-end space-x-3">
                        <div className="flex-1 relative">
                            <textarea
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Message..."
                                className="w-full px-4 py-3 bg-dark-700 border border-dark-600/50 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 text-sm max-h-24 text-white placeholder-gray-400"
                                rows={1}
                                disabled={isTyping}
                            />
                        </div>
                        <button
                            onClick={handleSendMessage}
                            disabled={!inputText.trim() || isTyping}
                            className="flex-shrink-0 w-10 h-10 bg-primary-500 text-white rounded-full flex items-center justify-center hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Messages List View
    return (
        <div className="flex-1 flex flex-col h-full bg-dark-800 text-white">
            {/* Header */}
            <div className="px-4 py-3 border-b border-dark-600/50 bg-dark-700/50">
                <h1 className="text-xl font-semibold text-white text-center">Messages</h1>
            </div>

            {/* Conversation List */}
            <div className="flex-1 overflow-y-auto">
                <div className="p-4">
                    <button
                        onClick={startConversation}
                        className="w-full bg-dark-700/50 border border-dark-600/50 rounded-xl p-4 hover:bg-dark-700/70 hover:border-primary-500/30 transition-all duration-200 text-left"
                    >
                        <div className="flex items-start space-x-3">
                            <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-full overflow-hidden">
                                    <Image
                                        src="/fin-logo.svg"
                                        alt="Fin AI"
                                        width={40}
                                        height={40}
                                        className="w-full h-full"
                                    />
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-medium text-white truncate">
                                        Hi 👋 I&apos;m Fin, here to help if you need any...
                                    </p>
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                    </div>
                                </div>
                                <p className="text-xs text-gray-400 mt-1">Fin.ai • 2w ago</p>
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Messages;
