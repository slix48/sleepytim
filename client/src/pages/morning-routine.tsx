import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sun, Droplets, Dumbbell, Brain, CheckCircle, Circle } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { MorningRoutineLog } from "@shared/schema";

const MorningRoutine = () => {
  const [selectedMood, setSelectedMood] = useState<string>("good");
  const { toast } = useToast();
  const today = new Date().toISOString().split('T')[0];

  const { data: todayLog, isLoading } = useQuery<MorningRoutineLog>({
    queryKey: ["/api/morning-routine-logs", today],
  });

  const updateRoutine = useMutation({
    mutationFn: async (updates: Partial<MorningRoutineLog>) => {
      if (todayLog) {
        return apiRequest("PUT", `/api/morning-routine-logs/${todayLog.id}`, updates);
      } else {
        return apiRequest("POST", "/api/morning-routine-logs", {
          date: today,
          sunlightExposure: false,
          hydration: false,
          movement: false,
          mindfulness: false,
          mood: selectedMood,
          ...updates,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/morning-routine-logs", today] });
      toast({
        title: "Routine Updated",
        description: "Your morning routine has been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update routine. Please try again.",
        variant: "destructive",
      });
    },
  });

  const routineItems = [
    {
      id: "sunlightExposure",
      icon: Sun,
      title: "Sunlight Exposure",
      description: "Get 15-20 minutes of natural light to regulate circadian rhythm.",
      color: "sleep-warning",
      progress: 5,
      total: 15,
      unit: "min",
      completed: todayLog?.sunlightExposure || false,
      citation: "Sleep Medicine Reviews, 2021",
      science: "Morning light exposure suppresses melatonin and advances circadian phase, improving nighttime sleep.",
    },
    {
      id: "hydration",
      icon: Droplets,
      title: "Hydration",
      description: "Drink 16-20 oz of water to rehydrate after sleep.",
      color: "sleep-blue",
      progress: 0,
      total: 20,
      unit: "oz",
      completed: todayLog?.hydration || false,
      citation: "American Journal of Clinical Nutrition, 2020",
      science: "Overnight fasting leads to mild dehydration. Early rehydration supports cognitive function and energy.",
    },
    {
      id: "movement",
      icon: Dumbbell,
      title: "Gentle Movement",
      description: "5-10 minutes of stretching or light exercise.",
      color: "sleep-success",
      action: "Start 5-min Routine",
      completed: todayLog?.movement || false,
      citation: "Sports Medicine Journal, 2020",
      science: "Light morning exercise increases alertness, improves mood, and enhances sleep quality for the following night.",
    },
    {
      id: "mindfulness",
      icon: Brain,
      title: "Mindfulness",
      description: "Brief meditation or gratitude practice.",
      color: "sleep-teal",
      action: "3-min Meditation",
      completed: todayLog?.mindfulness || false,
      citation: "Mindfulness Journal, 2019",
      science: "Morning mindfulness practice reduces stress hormones and sets a positive mental framework for the day.",
    },
  ];

  const moods = [
    { emoji: "😴", label: "Tired", value: "tired" },
    { emoji: "😐", label: "Okay", value: "okay" },
    { emoji: "😊", label: "Good", value: "good" },
    { emoji: "😄", label: "Great", value: "great" },
    { emoji: "🚀", label: "Energized", value: "energized" },
  ];

  const toggleActivity = (activityId: string) => {
    const currentValue = todayLog?.[activityId as keyof MorningRoutineLog] as boolean || false;
    updateRoutine.mutate({ [activityId]: !currentValue });
  };

  const setMood = (mood: string) => {
    setSelectedMood(mood);
    updateRoutine.mutate({ mood });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-sleep-gray rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-48 bg-sleep-gray rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  const completedCount = routineItems.filter(item => item.completed).length;
  const progressPercentage = (completedCount / routineItems.length) * 100;

  return (
    <div className="space-y-6 fade-in">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-sleep-text mb-4">
          Morning Routine Coaching
        </h2>
        <p className="text-sleep-light-gray text-lg">
          Start your day right with science-backed morning practices
        </p>
      </div>

      <Card className="bg-sleep-card border-sleep-border">
        <CardContent className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-sleep-text">Morning Routine Coaching</h3>
            <div className="flex items-center space-x-2">
              <span className="text-sleep-light-gray text-sm">
                Progress: {completedCount}/{routineItems.length}
              </span>
              <div className="w-16 bg-sleep-gray rounded-full h-2">
                <div 
                  className="bg-sleep-success h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {routineItems.map((item) => (
              <Card key={item.id} className="bg-sleep-bg border-sleep-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 bg-${item.color}/20 rounded-xl flex items-center justify-center`}>
                      <item.icon className={`text-${item.color} text-xl h-6 w-6`} />
                    </div>
                    <button
                      onClick={() => toggleActivity(item.id)}
                      disabled={updateRoutine.isPending}
                      className={`transition-colors ${
                        item.completed
                          ? "text-sleep-success hover:text-sleep-teal"
                          : "text-sleep-light-gray hover:text-sleep-success"
                      }`}
                    >
                      {item.completed ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : (
                        <Circle className="h-6 w-6" />
                      )}
                    </button>
                  </div>
                  
                  <h4 className="text-sleep-text font-medium mb-2">{item.title}</h4>
                  <p className="text-sleep-light-gray text-sm mb-3">{item.description}</p>
                  
                  {item.progress !== undefined && (
                    <div className="bg-sleep-card rounded-lg p-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-sleep-light-gray">Progress</span>
                        <span className={`text-${item.color}`}>
                          {item.progress}/{item.total} {item.unit}
                        </span>
                      </div>
                      <div className="w-full bg-sleep-gray rounded-full h-1 mt-1">
                        <div 
                          className={`bg-${item.color} h-1 rounded-full transition-all duration-500`}
                          style={{ width: `${(item.progress / item.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  
                  {item.action && (
                    <Button 
                      onClick={() => toggleActivity(item.id)}
                      disabled={updateRoutine.isPending}
                      className={`w-full bg-${item.color}/20 hover:bg-${item.color}/30 border border-${item.color}/30 text-${item.color} text-sm font-medium`}
                      variant="ghost"
                    >
                      {item.action}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Morning Mood Tracker */}
          <Card className="bg-sleep-bg border-sleep-border">
            <CardContent className="p-4">
              <h4 className="text-sleep-text font-semibold mb-4">How are you feeling this morning?</h4>
              <div className="flex items-center justify-between">
                {moods.map((mood) => (
                  <button
                    key={mood.value}
                    onClick={() => setMood(mood.value)}
                    disabled={updateRoutine.isPending}
                    className={`flex flex-col items-center space-y-1 p-3 rounded-xl transition-colors ${
                      (todayLog?.mood || selectedMood) === mood.value
                        ? "bg-sleep-success/20 border border-sleep-success/30"
                        : "hover:bg-sleep-card"
                    }`}
                  >
                    <span className="text-2xl">{mood.emoji}</span>
                    <span className={`text-xs ${
                      (todayLog?.mood || selectedMood) === mood.value
                        ? "text-sleep-success font-medium"
                        : "text-sleep-light-gray"
                    }`}>
                      {mood.label}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default MorningRoutine;
