import React, { useState } from "react";
import { Search, ChevronRight, ArrowLeft } from "lucide-react";

type HelpCollection = {
    id: string;
    title: string;
    description: string;
    articleCount: number;
    icon?: string;
};

const Help: React.FC = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCollection, setSelectedCollection] = useState<string | null>(null);

    const helpCollections: HelpCollection[] = [
        {
            id: "intercom-overview",
            title: "Intercom Overview",
            description: "See how your AI-first customer service solution works.",
            articleCount: 23,
        },
        {
            id: "getting-started",
            title: "Getting Started",
            description: "Everything you need to know to get started with Intercom.",
            articleCount: 29,
        },
        {
            id: "fin-ai-agent",
            title: "Fin AI Agent",
            description: "Resolving customer questions instantly and accurately—from live chat to email.",
            articleCount: 55,
        },
        {
            id: "channels",
            title: "Channels",
            description: "Enabling the channels you use to communicate with customers, all from the Inbox.",
            articleCount: 42,
        },
        {
            id: "inbox",
            title: "Inbox",
            description: "Managing customer conversations and team collaboration.",
            articleCount: 38,
        },
        {
            id: "automation",
            title: "Automation",
            description: "Setting up workflows to automate repetitive tasks.",
            articleCount: 31,
        },
        {
            id: "reporting",
            title: "Reporting & Analytics",
            description: "Understanding your team's performance and customer satisfaction.",
            articleCount: 27,
        },
        {
            id: "integrations",
            title: "Integrations",
            description: "Connecting Intercom with your existing tools and platforms.",
            articleCount: 19,
        },
    ];

    const filteredCollections = helpCollections.filter(collection =>
        collection.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        collection.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (selectedCollection) {
        const collection = helpCollections.find(c => c.id === selectedCollection);
        return (
            <div className="flex-1 flex flex-col h-full bg-dark-800 text-white">
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-dark-600/50 bg-dark-700/50">
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={() => setSelectedCollection(null)}
                            className="p-1 hover:bg-dark-600/50 rounded-lg transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-400" />
                        </button>
                        <h1 className="text-lg font-semibold text-white">{collection?.title}</h1>
                    </div>
                </div>

                {/* Collection Content */}
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="space-y-4">
                        <p className="text-gray-300 text-sm">{collection?.description}</p>

                        {/* Sample Articles */}
                        <div className="space-y-3">
                            <div className="bg-dark-700/50 border border-dark-600/50 rounded-xl p-4 hover:bg-dark-700/70 hover:border-primary-500/30 transition-colors cursor-pointer">
                                <h3 className="text-white font-medium mb-2">Getting started with {collection?.title}</h3>
                                <p className="text-gray-400 text-sm">Learn the basics and set up your first configuration.</p>
                            </div>

                            <div className="bg-dark-700/50 border border-dark-600/50 rounded-xl p-4 hover:bg-dark-700/70 hover:border-primary-500/30 transition-colors cursor-pointer">
                                <h3 className="text-white font-medium mb-2">Advanced features and customization</h3>
                                <p className="text-gray-400 text-sm">Explore advanced options and customization capabilities.</p>
                            </div>

                            <div className="bg-dark-700/50 border border-dark-600/50 rounded-xl p-4 hover:bg-dark-700/70 hover:border-primary-500/30 transition-colors cursor-pointer">
                                <h3 className="text-white font-medium mb-2">Troubleshooting common issues</h3>
                                <p className="text-gray-400 text-sm">Solutions to frequently encountered problems.</p>
                            </div>

                            <div className="bg-dark-700/50 border border-dark-600/50 rounded-xl p-4 hover:bg-dark-700/70 hover:border-primary-500/30 transition-colors cursor-pointer">
                                <h3 className="text-white font-medium mb-2">Best practices and tips</h3>
                                <p className="text-gray-400 text-sm">Expert recommendations for optimal usage.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-dark-800 text-white">
            {/* Header */}
            <div className="px-4 py-3 border-b border-dark-600/50 bg-dark-700/50">
                <h1 className="text-xl font-semibold text-white text-center">Help</h1>
            </div>

            {/* Search Bar */}
            <div className="px-4 py-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search for help"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-dark-700 border border-dark-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    />
                </div>
            </div>

            {/* Collections Count */}
            <div className="px-4 pb-4">
                <p className="text-gray-400 text-sm">
                    {filteredCollections.length} collection{filteredCollections.length !== 1 ? 's' : ''}
                </p>
            </div>

            {/* Help Collections */}
            <div className="flex-1 overflow-y-auto px-4 pb-4">
                <div className="space-y-3">
                    {filteredCollections.map((collection) => (
                        <button
                            key={collection.id}
                            onClick={() => setSelectedCollection(collection.id)}
                            className="w-full bg-dark-700/50 border border-dark-600/50 rounded-xl p-4 hover:bg-dark-700/70 hover:border-primary-500/30 transition-all duration-200 text-left group"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <h3 className="text-white font-semibold mb-2 text-lg">
                                        {collection.title}
                                    </h3>
                                    <p className="text-gray-300 text-sm leading-relaxed mb-3">
                                        {collection.description}
                                    </p>
                                    <p className="text-gray-500 text-xs">
                                        {collection.articleCount} articles
                                    </p>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-200 ml-4 flex-shrink-0" />
                            </div>
                        </button>
                    ))}
                </div>

                {filteredCollections.length === 0 && searchQuery && (
                    <div className="text-center py-8">
                        <p className="text-gray-400">No collections found matching &ldquo;{searchQuery}&rdquo;</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Help;
