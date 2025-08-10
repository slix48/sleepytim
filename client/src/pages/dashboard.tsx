import { Moon } from "lucide-react";
import SleepStatusCards from "@/components/sleep-status-cards";
import QuickActions from "@/components/quick-actions";
import FAQSection from "@/components/faq-section";
import SleepMythsFacts from "@/components/sleep-myths-facts";

const Dashboard = () => {
  return (
    <div className="space-y-12 fade-in">
      {/* Header */}
      <section className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-sleep-text mb-4">
          Your Sleep Journey
        </h2>
        <p className="text-sleep-light-gray text-lg">
          Science-backed guidance for better sleep quality
        </p>
      </section>

      {/* Sleep Status Cards */}
      <SleepStatusCards />

      {/* Quick Actions */}
      <QuickActions />

      {/* Sleep Myths & Facts */}
      <SleepMythsFacts />

      {/* FAQ Section */}
      <FAQSection />

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-14 h-14 sleep-gradient rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center group">
          <Moon className="text-white text-xl group-hover:animate-pulse" />
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
