import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Circle, Clock, Lightbulb, Coffee, Phone } from "lucide-react";

const PreSleepChecklist = () => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const checklistItems = [
    {
      id: "caffeine",
      icon: Coffee,
      time: "6+ hours before bed",
      title: "Stop Caffeine Intake",
      description: "Caffeine has a half-life of 5-6 hours and can disrupt sleep even if you don't feel alert.",
      citation: "Sleep Medicine Reviews, 2013",
      color: "sleep-warning",
    },
    {
      id: "screens-2h",
      icon: Phone,
      time: "2 hours before bed",
      title: "Reduce Blue Light Exposure",
      description: "Blue light suppresses melatonin production by up to 50%. Use night mode or blue light glasses.",
      citation: "Harvard Health, 2020",
      color: "sleep-blue",
    },
    {
      id: "exercise",
      icon: Lightbulb,
      time: "3+ hours before bed", 
      title: "Finish Vigorous Exercise",
      description: "Intense exercise raises core body temperature and adrenaline, which can delay sleep onset.",
      citation: "Sleep Medicine, 2019",
      color: "sleep-teal",
    },
    {
      id: "meals",
      icon: Clock,
      time: "2-3 hours before bed",
      title: "Finish Large Meals",
      description: "Late meals can cause discomfort and disrupt sleep. Light snacks are okay if needed.",
      citation: "Nutrients Journal, 2020",
      color: "sleep-success",
    },
    {
      id: "dim-lights",
      icon: Lightbulb,
      time: "1 hour before bed",
      title: "Dim All Lights",
      description: "Gradual light reduction signals your brain to start producing melatonin naturally.",
      citation: "Journal of Clinical Medicine, 2021",
      color: "sleep-warning",
    },
    {
      id: "relaxation",
      icon: Circle,
      time: "30 minutes before bed",
      title: "Start Relaxation Routine",
      description: "Reading, meditation, or gentle stretching helps transition your mind to sleep mode.",
      citation: "Sleep Health Journal, 2018",
      color: "sleep-blue",
    },
  ];

  const toggleItem = (itemId: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const progressPercentage = (completedCount / checklistItems.length) * 100;

  return (
    <Card className="bg-sleep-card border-sleep-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-sleep-text">Pre-Sleep Checklist</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sleep-light-gray text-sm">
              {completedCount}/{checklistItems.length} complete
            </span>
            <div className="w-16 bg-sleep-gray rounded-full h-2">
              <div 
                className="bg-sleep-success h-2 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {checklistItems.map((item) => (
            <div
              key={item.id}
              className={`bg-sleep-bg rounded-xl p-4 border transition-colors ${
                checkedItems[item.id] 
                  ? "border-sleep-success/50 bg-sleep-success/10" 
                  : "border-sleep-border hover:border-sleep-blue/50"
              }`}
            >
              <div className="flex items-start space-x-4">
                <button
                  onClick={() => toggleItem(item.id)}
                  className={`mt-1 transition-colors ${
                    checkedItems[item.id]
                      ? "text-sleep-success"
                      : "text-sleep-light-gray hover:text-sleep-success"
                  }`}
                >
                  {checkedItems[item.id] ? (
                    <CheckCircle className="h-6 w-6" />
                  ) : (
                    <Circle className="h-6 w-6" />
                  )}
                </button>

                <div className={`w-10 h-10 bg-${item.color}/20 rounded-xl flex items-center justify-center`}>
                  <item.icon className={`text-${item.color} h-5 w-5`} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-medium ${
                      checkedItems[item.id] ? "text-sleep-success" : "text-sleep-text"
                    }`}>
                      {item.title}
                    </h4>
                    <span className={`text-xs px-2 py-1 rounded bg-${item.color}/20 text-${item.color}`}>
                      {item.time}
                    </span>
                  </div>
                  <p className="text-sleep-light-gray text-sm mb-2">{item.description}</p>
                  <cite className="text-xs text-sleep-blue italic">{item.citation}</cite>
                </div>
              </div>
            </div>
          ))}
        </div>

        {completedCount === checklistItems.length && (
          <div className="mt-6 p-4 bg-sleep-success/20 border border-sleep-success/30 rounded-xl">
            <div className="flex items-center space-x-2">
              <CheckCircle className="text-sleep-success h-5 w-5" />
              <span className="text-sleep-success font-medium">Great job! You're ready for optimal sleep.</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PreSleepChecklist;