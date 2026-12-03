import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { OrgFlow } from "@/components/OrgFlow";
import { TryIt } from "@/components/TryIt";
import { Close, Security } from "@/components/Closing";
import { Footer } from "@/components/Footer";

// The old soft-board sections (Story, Playground, the moods sheet, the use-case tiles) are retired;
// their components stay in src/components until the owner decides to delete them.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <OrgFlow />
        <TryIt />
        <Security />
        <Close />
      </main>
      <Footer />
    </>
  );
}
