import React from "react";

type SectionProps = {
  page: string;
};

const Section: React.FC<SectionProps> = ({ page }) => {
  const content: Record<string, string> = {
    home: "🏠 Welcome to Home!",
    messages: "💬 This is the Messages section.",
    help: "❓ Help content goes here.",
    news: "📰 Latest news updates here.",
  };

  return (
    <div className="flex-1 p-4 overflow-y-auto">
      <p className="text-lg">{content[page]}</p>
    </div>
  );
};

export default Section;
