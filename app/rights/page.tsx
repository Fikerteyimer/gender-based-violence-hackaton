
import RightsIntro from "../Component/Rights/RightsIntro";
import RightsCards from "../Component/Rights/RightsCards";
import ConstitutionGuide from "../Component/Rights/ConstitutionGuide";
import ViolenceAwareness from "../Component/Rights/ViolenceAwareness";
import SafetyGuide from "../Component/Rights/SafetyGuide";
import SupportSection from "../Component/Rights/SupportSection";

export default function RightsPage() {
  return (
    <main className="min-h-screen bg-[#f8faed] text-[#292f1c]">
      <RightsIntro />
      <RightsCards />
      <ConstitutionGuide />
      <ViolenceAwareness />
      <SafetyGuide />
      <SupportSection />
    </main>
  );
}
