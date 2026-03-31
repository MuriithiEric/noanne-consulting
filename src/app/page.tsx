import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSidebar from "@/components/layout/FloatingSidebar";
import Hero from "@/components/sections/Hero";
import FeaturedPodcast from "@/components/sections/FeaturedPodcast";
import WhatWeDo from "@/components/sections/WhatWeDo";
import WhyNoanne from "@/components/sections/WhyNoanne";
import ServicesGrid from "@/components/sections/ServicesGrid";
import VideoBlock from "@/components/sections/VideoBlock";
import MeetFounder from "@/components/sections/MeetFounder";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <FloatingSidebar />
      <main>
        <Hero />
        <FeaturedPodcast />
        <WhatWeDo />
        <WhyNoanne />
        <ServicesGrid />
        <VideoBlock />
        <MeetFounder />
      </main>
      <Footer />
    </>
  );
}
