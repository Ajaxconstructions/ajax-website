import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MotorsportPartnership } from "@/components/MotorsportPartnership";
import { Navbar } from "@/components/Navbar";
import { RecentWork } from "@/components/RecentWork";
import { Services } from "@/components/Services";
import { TrustBar } from "@/components/TrustBar";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <TrustBar />
        <Services />
        <RecentWork />
        <About />
        <WhyChooseUs />
        <MotorsportPartnership />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
