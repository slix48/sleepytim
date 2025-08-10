import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, X, BookOpen, Lightbulb } from "lucide-react";

const SleepMythsFacts = () => {
  const mythsAndFacts = [
    {
      type: "myth",
      statement: "You can catch up on sleep during weekends",
      truth: "Sleep debt accumulates and cannot be fully repaid. Consistent sleep schedule is more beneficial than binge sleeping.",
      citation: "Sleep Research Society, 2020",
    },
    {
      type: "fact",
      statement: "Consistent sleep schedules improve sleep quality",
      truth: "Research shows consistent sleep schedules improve sleep quality by up to 50% by supporting your natural circadian rhythm.",
      citation: "Harvard Medical School, 2021",
    },
    {
      type: "myth",
      statement: "Alcohol helps you sleep better",
      truth: "While alcohol may help you fall asleep faster, it significantly reduces REM sleep quality and causes frequent awakenings.",
      citation: "Journal of Sleep Medicine, 2019",
    },
    {
      type: "fact",
      statement: "Room temperature affects sleep quality significantly",
      truth: "Core body temperature naturally drops before sleep. Cooler rooms (60-67°F) support this process and deeper sleep.",
      citation: "Sleep Medicine Reviews, 2012",
    },
    {
      type: "myth",
      statement: "Older adults need less sleep than younger people",
      truth: "Sleep needs remain relatively stable throughout adulthood. Older adults still need 7-8 hours but may experience more fragmented sleep.",
      citation: "National Sleep Foundation, 2023",
    },
    {
      type: "fact",
      statement: "Exercise timing impacts sleep quality",
      truth: "Regular exercise improves sleep, but vigorous exercise within 3 hours of bedtime can be stimulating and delay sleep onset.",
      citation: "Sleep Health Journal, 2018",
    },
  ];

  return (
    <Card className="bg-sleep-card border-sleep-border">
      <CardContent className="p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-sleep-teal/20 rounded-xl flex items-center justify-center">
            <BookOpen className="text-sleep-teal h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-sleep-text">Sleep Science: Myths vs Facts</h3>
            <p className="text-sleep-light-gray text-sm">Evidence-based insights to improve your sleep knowledge</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mythsAndFacts.map((item, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border transition-all hover:scale-105 ${
                item.type === "myth"
                  ? "bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800/30"
                  : "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800/30"
              }`}
            >
              <div className="flex items-start space-x-3 mb-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-0.5 ${
                  item.type === "myth"
                    ? "bg-red-100 dark:bg-red-900/30"
                    : "bg-green-100 dark:bg-green-900/30"
                }`}>
                  {item.type === "myth" ? (
                    <X className="text-red-600 dark:text-red-400 h-4 w-4" />
                  ) : (
                    <CheckCircle className="text-green-600 dark:text-green-400 h-4 w-4" />
                  )}
                </div>
                <div className="flex-1">
                  <span className={`text-xs font-semibold uppercase tracking-wide ${
                    item.type === "myth"
                      ? "text-red-600 dark:text-red-400"
                      : "text-green-600 dark:text-green-400"
                  }`}>
                    {item.type}
                  </span>
                  <h4 className="text-sleep-text font-semibold text-sm mt-1 leading-snug">
                    {item.statement}
                  </h4>
                </div>
              </div>
              
              <p className="text-sleep-light-gray text-xs mb-3 leading-relaxed">
                {item.truth}
              </p>
              
              <div className="flex items-center space-x-2">
                <Lightbulb className="text-sleep-blue h-3 w-3" />
                <cite className="text-xs text-sleep-blue italic">{item.citation}</cite>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-br from-sleep-blue/10 to-sleep-teal/10 border border-sleep-blue/20 rounded-xl">
          <div className="flex items-start space-x-3">
            <BookOpen className="text-sleep-blue h-5 w-5 mt-0.5" />
            <div>
              <h5 className="text-sleep-text font-semibold mb-2">Learn More</h5>
              <p className="text-sleep-light-gray text-sm mb-2">
                Want to dive deeper into sleep science? These resources provide evidence-based information:
              </p>
              <ul className="text-sleep-light-gray text-xs space-y-1">
                <li>• National Sleep Foundation (sleepfoundation.org)</li>
                <li>• CDC Sleep and Sleep Disorders</li>
                <li>• Stanford Center for Sleep Sciences</li>
                <li>• Journal of Clinical Sleep Medicine</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SleepMythsFacts;