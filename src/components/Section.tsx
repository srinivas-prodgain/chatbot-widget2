import React from "react";
import Home from "./Home";
import Messages from "./Messages";
import Help from "./Help";
import News from "./News";

type SectionProps = {
  page: string;
};

const Section: React.FC<SectionProps> = ({ page }) => {
  switch (page) {
    case "home":
      return <Home />;
    case "messages":
      return <Messages />;
    case "help":
      return <Help />;
    case "news":
      return <News />;
    default:
      return <Home />;
  }
};

export default Section;