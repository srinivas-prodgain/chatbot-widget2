import React from "react";
import Image from "next/image";
import { ExternalLink, Users } from "lucide-react";

type NewsItem = {
    id: string;
    title: string;
    description: string;
    category: string;
    date: string;
    isNew?: boolean;
    image?: string;
};

const News: React.FC = () => {
    const newsItems: NewsItem[] = [
        {
            id: "fin-insights",
            title: "Expand Fin&apos;s knowledge with internal articles",
            description: "You can now enable internal articles as a knowledge source for Fin.",
            category: "Fin AI Agent",
            date: "2w ago",
            isNew: true,
        },
        {
            id: "photography-alps",
            title: "Photography in the Alps",
            description: "The Alps offer some of the most dramatic landscapes in the world — snow-capped peaks, pristine lakes, and ever-changing weather conditions.",
            category: "Product Update",
            date: "1w ago",
        },
        {
            id: "customer-insights",
            title: "New Customer Insights Dashboard",
            description: "Get deeper insights into customer behavior with our new analytics dashboard featuring real-time metrics and custom reporting.",
            category: "Feature Release",
            date: "3d ago",
            isNew: true,
        },
        {
            id: "mobile-improvements",
            title: "Mobile App Performance Improvements",
            description: "We've optimized the mobile experience with faster loading times and improved offline capabilities.",
            category: "Performance",
            date: "5d ago",
        },
    ];

    const teamMembers = [
        { id: 1, name: "Alex", avatar: "👨‍💻" },
        { id: 2, name: "Sarah", avatar: "👩‍💼" },
        { id: 3, name: "Mike", avatar: "👨‍🎨" },
    ];

    return (
        <div className="flex-1 flex flex-col h-full bg-dark-800 text-white overflow-y-auto">
            {/* Header */}
            <div className="px-4 py-3 border-b border-dark-600/50 bg-dark-700/50">
                <h1 className="text-xl font-semibold text-white text-center">News</h1>
            </div>

            {/* Latest Section */}
            <div className="px-4 py-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-1">Latest</h2>
                        <p className="text-gray-400">From Team Fin.ai</p>
                    </div>
                    <div className="flex -space-x-2">
                        {teamMembers.map((member) => (
                            <div
                                key={member.id}
                                className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center border-2 border-dark-800 text-lg"
                                title={member.name}
                            >
                                {member.avatar}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Featured Article with Image Placeholder */}
                <div className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 rounded-2xl p-6 mb-6 relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 0%, transparent 50%), 
                             radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)`
                    }}></div>

                    {/* Content */}
                    <div className="relative z-10">
                        {/* Alps landscape image */}
                        <div className="bg-white/10 rounded-xl p-4 mb-4 backdrop-blur-sm">
                            <div className="h-32 bg-white/10 rounded-lg overflow-hidden relative">
                                <Image
                                    src="/alps-landscape.svg"
                                    alt="Photography in the Alps"
                                    width={400}
                                    height={240}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                                <div className="absolute bottom-2 left-2 text-white">
                                    <p className="text-white text-sm font-medium">Photography in the Alps</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center space-x-2 mb-2">
                            <span className="bg-dark-800/30 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">Fin</span>
                            <span className="bg-dark-800/30 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">AI Agent</span>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-3">
                            Expand Fin&apos;s knowledge with internal articles
                        </h3>
                        <p className="text-white/90 text-sm leading-relaxed">
                            You can now enable internal articles as a knowledge source for Fin.
                        </p>
                    </div>
                </div>

                {/* News Articles List */}
                <div className="space-y-4">
                    {newsItems.map((item) => (
                        <div
                            key={item.id}
                            className="bg-dark-700/50 border border-dark-600/50 rounded-xl p-4 hover:bg-dark-700/70 hover:border-primary-500/30 transition-all duration-200 cursor-pointer group"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <span className="text-xs text-gray-400">{item.category}</span>
                                        {item.isNew && (
                                            <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">New</span>
                                        )}
                                    </div>

                                    <h4 className="text-white font-semibold mb-2 group-hover:text-primary-400 transition-colors duration-200">
                                        {item.title}
                                    </h4>

                                    <p className="text-gray-300 text-sm leading-relaxed mb-3">
                                        {item.description}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-gray-500">{item.date}</span>
                                        <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors duration-200" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Feature Placeholder */}
                <div className="mt-6 bg-dark-700/30 border border-dark-600/30 rounded-2xl p-6 hover:border-primary-500/30 transition-all duration-200">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">Developer Updates</h3>
                        <Users className="w-5 h-5 text-gray-400" />
                    </div>

                    {/* Code/Documentation Preview */}
                    <div className="bg-dark-800/50 rounded-lg p-4 font-mono text-sm border border-dark-600/30">
                        <div className="text-primary-400 mb-2"># Latest API Changes</div>
                        <div className="text-gray-300">
                            <span className="text-primary-400">POST</span> /api/v2/articles
                        </div>
                        <div className="text-gray-300">
                            <span className="text-primary-500">PUT</span> /api/v2/knowledge-base
                        </div>
                        <div className="text-gray-500 mt-2">
                            + Enhanced internal article support
                        </div>
                    </div>

                    <div className="mt-4 flex items-center space-x-2">
                        <span className="bg-primary-500/20 text-primary-400 text-xs px-2 py-1 rounded-full">Fin</span>
                        <span className="text-gray-400 text-xs">+ 2 labels</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default News;
