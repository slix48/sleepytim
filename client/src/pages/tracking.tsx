import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trophy } from "lucide-react";
import ProgressChart from "@/components/progress-chart";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { SleepLog } from "@shared/schema";

const Tracking = () => {
  const [sleepDuration, setSleepDuration] = useState("7-8 hours");
  const [sleepQuality, setSleepQuality] = useState("Good");
  const [morningMood, setMorningMood] = useState("😊 Good");
  const { toast } = useToast();

  const { data: sleepLogs, isLoading } = useQuery<SleepLog[]>({
    queryKey: ["/api/sleep-logs"],
  });

  const logSleep = useMutation({
    mutationFn: async (logData: any) => {
      const today = new Date().toISOString().split('T')[0];
      return apiRequest("POST", "/api/sleep-logs", {
        date: today,
        duration: getDurationFromText(sleepDuration),
        quality: getQualityFromText(sleepQuality),
        mood: getMoodFromText(morningMood),
        notes: "",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sleep-logs"] });
      toast({
        title: "Sleep Logged",
        description: "Your sleep data has been recorded successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to log sleep data. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getDurationFromText = (text: string): number => {
    if (text.includes("< 6")) return 5.5;
    if (text.includes("6-7")) return 6.5;
    if (text.includes("7-8")) return 7.5;
    if (text.includes("8-9")) return 8.5;
    if (text.includes("> 9")) return 9.5;
    return 7.5;
  };

  const getQualityFromText = (text: string): number => {
    const qualityMap: Record<string, number> = {
      "Poor": 1,
      "Fair": 2,
      "Good": 3,
      "Very Good": 4,
      "Excellent": 5,
    };
    return qualityMap[text] || 3;
  };

  const getMoodFromText = (text: string): string => {
    if (text.includes("Tired")) return "tired";
    if (text.includes("Okay")) return "okay";
    if (text.includes("Good")) return "good";
    if (text.includes("Great")) return "great";
    if (text.includes("Energized")) return "energized";
    return "good";
  };

  const calculateStats = () => {
    if (!sleepLogs || sleepLogs.length === 0) {
      return {
        averageSleep: "7h 45m",
        qualityScore: "85%",
        consistency: "92%",
        bestDay: "Friday",
      };
    }

    const weeklyLogs = sleepLogs.slice(0, 7);
    const avgDuration = weeklyLogs.reduce((sum, log) => sum + (log.duration || 7.5), 0) / weeklyLogs.length;
    const avgQuality = weeklyLogs.reduce((sum, log) => sum + log.quality, 0) / weeklyLogs.length;
    
    const hours = Math.floor(avgDuration);
    const minutes = Math.round((avgDuration - hours) * 60);

    return {
      averageSleep: `${hours}h ${minutes}m`,
      qualityScore: `${Math.round(avgQuality * 20)}%`,
      consistency: "92%", // Mock consistency calculation
      bestDay: "Friday", // Mock best day
    };
  };

  const stats = calculateStats();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-sleep-gray rounded animate-pulse"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="h-64 bg-sleep-gray rounded animate-pulse"></div>
          </div>
          <div>
            <div className="h-64 bg-sleep-gray rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 fade-in">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-sleep-text mb-4">
          Sleep Tracking & Progress
        </h2>
        <p className="text-sleep-light-gray text-lg">
          Monitor your sleep patterns and track improvements over time
        </p>
      </div>

      <Card className="bg-sleep-card border-sleep-border">
        <CardContent className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-sleep-text">Sleep Tracking & Progress</h3>
            <Button 
              onClick={() => logSleep.mutate({})}
              disabled={logSleep.isPending}
              className="bg-sleep-blue hover:bg-sleep-blue/80 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Log Last Night
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Weekly Progress Chart */}
            <div className="lg:col-span-2 space-y-6">
              <ProgressChart sleepLogs={sleepLogs || []} />

              {/* Sleep Log Form */}
              <Card className="bg-sleep-bg border-sleep-border">
                <CardContent className="p-4">
                  <h4 className="text-sleep-text font-semibold mb-4">Quick Sleep Log</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sleep-light-gray text-sm font-medium mb-2">
                        Sleep Duration
                      </label>
                      <Select value={sleepDuration} onValueChange={setSleepDuration}>
                        <SelectTrigger className="bg-sleep-card border-sleep-border text-sleep-text">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="< 6 hours">&lt; 6 hours</SelectItem>
                          <SelectItem value="6-7 hours">6-7 hours</SelectItem>
                          <SelectItem value="7-8 hours">7-8 hours</SelectItem>
                          <SelectItem value="8-9 hours">8-9 hours</SelectItem>
                          <SelectItem value="> 9 hours">&gt; 9 hours</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="block text-sleep-light-gray text-sm font-medium mb-2">
                        Sleep Quality
                      </label>
                      <Select value={sleepQuality} onValueChange={setSleepQuality}>
                        <SelectTrigger className="bg-sleep-card border-sleep-border text-sleep-text">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Poor">Poor</SelectItem>
                          <SelectItem value="Fair">Fair</SelectItem>
                          <SelectItem value="Good">Good</SelectItem>
                          <SelectItem value="Very Good">Very Good</SelectItem>
                          <SelectItem value="Excellent">Excellent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="block text-sleep-light-gray text-sm font-medium mb-2">
                        Morning Mood
                      </label>
                      <Select value={morningMood} onValueChange={setMorningMood}>
                        <SelectTrigger className="bg-sleep-card border-sleep-border text-sleep-text">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="😴 Tired">😴 Tired</SelectItem>
                          <SelectItem value="😐 Okay">😐 Okay</SelectItem>
                          <SelectItem value="😊 Good">😊 Good</SelectItem>
                          <SelectItem value="😄 Great">😄 Great</SelectItem>
                          <SelectItem value="🚀 Energized">🚀 Energized</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => logSleep.mutate({})}
                    disabled={logSleep.isPending}
                    className="mt-4 w-full bg-sleep-success hover:bg-sleep-success/80 text-white"
                  >
                    Save Sleep Log
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Stats & Insights */}
            <div className="space-y-6">
              <Card className="bg-sleep-bg border-sleep-border">
                <CardContent className="p-4">
                  <h4 className="text-sleep-text font-semibold mb-4">Weekly Stats</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sleep-light-gray text-sm">Average Sleep</span>
                      <span className="text-sleep-text font-medium">{stats.averageSleep}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sleep-light-gray text-sm">Quality Score</span>
                      <span className="text-sleep-success font-medium">{stats.qualityScore}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sleep-light-gray text-sm">Consistency</span>
                      <span className="text-sleep-teal font-medium">{stats.consistency}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sleep-light-gray text-sm">Best Day</span>
                      <span className="text-sleep-warning font-medium">{stats.bestDay}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-sleep-success/20 to-sleep-teal/20 border-sleep-success/30">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Trophy className="text-sleep-warning h-5 w-5" />
                    <h5 className="text-sleep-text font-semibold">Achievement</h5>
                  </div>
                  <p className="text-sleep-light-gray text-sm">
                    7-day sleep consistency streak! Keep up the great work.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-sleep-bg border-sleep-border">
                <CardContent className="p-4">
                  <h5 className="text-sleep-text font-semibold mb-2">This Week's Insight</h5>
                  <p className="text-sleep-light-gray text-sm">
                    Your sleep quality improves by 12% on days when you follow the bedtime routine. 
                    Try maintaining consistency for even better results.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Tracking;
