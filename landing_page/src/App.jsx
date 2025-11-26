import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureSection from "./components/FeatureSection";
import WorkflowSection from "./components/WorkflowSection";
import Pricing from "./components/Pricing";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureSection />
      <WorkflowSection />
      <Pricing />
      <Feedback />
      <Footer />
    </>
  );
};

export default App;
