import HeroSection from "@/components/sections/HeroSection";
import TrustBar from "@/components/sections/TrustBar";
import ProblemSolution from "@/components/sections/ProblemSolution";
import PropertyUnits from "@/components/sections/PropertyUnits";
import Keunggulan from "@/components/sections/Keunggulan";
import KPRCalculator from "@/components/sections/KPRCalculator";
import Lokasi from "@/components/sections/Lokasi";
import Testimoni from "@/components/sections/Testimoni";
import AlurPembelian from "@/components/sections/AlurPembelian";
import FAQSection from "@/components/sections/FAQSection";
import FinalCTA from "@/components/sections/FinalCTA";
import SectionWrapper from "@/components/ui/SectionWrapper";

export default function HomePage() {
  return (
    <>
      <SectionWrapper>
        <HeroSection />
      </SectionWrapper>
      <SectionWrapper>
        <TrustBar />
      </SectionWrapper>
      <SectionWrapper>
        <ProblemSolution />
      </SectionWrapper>
      <SectionWrapper>
        <PropertyUnits />
      </SectionWrapper>
      <SectionWrapper>
        <Keunggulan />
      </SectionWrapper>
      <SectionWrapper>
        <KPRCalculator />
      </SectionWrapper>
      <SectionWrapper>
        <Lokasi />
      </SectionWrapper>
      <SectionWrapper>
        <Testimoni />
      </SectionWrapper>
      <SectionWrapper>
        <AlurPembelian />
      </SectionWrapper>
      <SectionWrapper>
        <FAQSection />
      </SectionWrapper>
      <SectionWrapper>
        <FinalCTA />
      </SectionWrapper>
    </>
  );
}
