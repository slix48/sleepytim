import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown } from "lucide-react";

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqItems = [
    {
      question: "Is it true that everyone needs 8 hours of sleep?",
      answer: "Not necessarily. Sleep needs vary by individual and age. Most adults need 7-9 hours, but some function well on 6-7 hours while others need 9+ hours.",
      citation: "National Sleep Foundation, 2023",
    },
    {
      question: "What room temperature is best for sleep?",
      answer: "The optimal sleep temperature is between 60-67°F (15.6-19.4°C). Cooler temperatures trigger natural melatonin production and support your circadian rhythm.",
      citation: "Harvard Medical School, 2022",
    },
    {
      question: "Can I 'catch up' on sleep during weekends?",
      answer: "Partial recovery is possible, but 'sleep debt' can't be fully repaid. Consistent sleep schedules are more beneficial than irregular catch-up attempts.",
      citation: "Sleep Research Society, 2023",
    },
    {
      question: "Is room temperature really that important?",
      answer: "Absolutely. Core body temperature drops 1-2°F during sleep. Rooms that are too warm (>70°F) can disrupt this natural cooling process and reduce deep sleep quality.",
      citation: "Journal of Sleep Medicine, 2022",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section>
      <Card className="bg-sleep-card border-sleep-border">
        <CardContent className="p-6 md:p-8">
          <h3 className="text-2xl font-bold text-sleep-text mb-6">Sleep Science FAQ</h3>
          
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="bg-sleep-bg rounded-xl border border-sleep-border overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-4 text-left flex items-center justify-between hover:bg-sleep-card transition-colors"
                >
                  <span className="text-sleep-text font-medium">{item.question}</span>
                  <ChevronDown
                    className={`text-sleep-light-gray transform transition-transform ${
                      openFAQ === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFAQ === index && (
                  <div className="p-4 pt-0">
                    <p className="text-sleep-light-gray text-sm mb-2">{item.answer}</p>
                    <cite className="text-xs text-sleep-blue">{item.citation}</cite>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default FAQSection;