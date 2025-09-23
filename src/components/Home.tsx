import React from "react";
import { MessageSquare, ArrowRight, Play } from "lucide-react";

const Home: React.FC = () => {
    return (
        <div className="flex-1 flex flex-col h-full bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white overflow-y-auto">
            {/* Welcome Section */}
            <div className="px-6 py-8 text-center">
                <div className="mb-6">
                    {/* Fin Logo */}
                    <div className="w-16 h-16 mx-auto mb-4">
                        <img
                            src="/fin-logo.svg"
                            alt="Fin AI Logo"
                            className="w-full h-full"
                        />
                    </div>
                </div>

                <h1 className="text-3xl font-light mb-2 text-gray-100">
                    Hello there.
                </h1>
                <h2 className="text-3xl font-semibold mb-8 text-white">
                    How <span className="font-bold">can we help?</span>
                </h2>
            </div>

            {/* Quick Action Card */}
            <div className="px-6 mb-6">
                <div className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-4 backdrop-blur-sm hover:bg-gray-800/70 transition-all duration-200 cursor-pointer group">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                                <img
                                    src="/fin-logo.svg"
                                    alt="Fin AI"
                                    className="w-6 h-6"
                                />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-white">Ask a question</h3>
                                <p className="text-gray-400 text-sm">AI Agent and team can help</p>
                            </div>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-200" />
                    </div>
                </div>
            </div>

            {/* Promotional Content */}
            <div className="px-6 mb-6">
                <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-2xl p-6 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 50%), 
                             radial-gradient(circle at 70% 70%, rgba(255,255,255,0.1) 0%, transparent 50%)`
                    }}></div>

                    {/* Content */}
                    <div className="relative z-10">
                        <div className="mb-4">
                            <h3 className="text-2xl font-bold text-white mb-2">
                                Built<br />
                                For<br />
                                You
                            </h3>
                        </div>

                        {/* Presentation image */}
                        <div className="mb-4 h-32 bg-white/10 rounded-lg overflow-hidden backdrop-blur-sm relative">
                            <img
                                src="/presentation-bg.svg"
                                alt="Product presentation"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 bg-black/30 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-black/40 transition-colors cursor-pointer">
                                    <Play className="w-8 h-8 text-white ml-1" />
                                </div>
                            </div>
                        </div>

                        <div className="text-white">
                            <h4 className="text-lg font-semibold mb-1">Watch our major product</h4>
                            <p className="text-white/90">launch on-demand</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Latest Updates */}
            <div className="px-6 pb-6">
                <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-6 backdrop-blur-sm">
                    <h3 className="text-xl font-semibold text-white mb-3">
                        A new era of Insights has arrived
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                        We announced Fin Insights, a groundbreaking, AI-powered product that gives you complete visibility into your team's performance and customer satisfaction.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Home;
