import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Clock, Activity, Volume2 } from "lucide-react";
import { calculateOptimalBedtime, formatTime } from "@/lib/sleep-calculations";
import type { User } from "@shared/schema";

const SleepStatusCards = () => {
  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-sleep-card border-sleep-border animate-pulse">
            <CardContent className="p-6">
              <div className="h-6 bg-sleep-gray rounded mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-sleep-gray rounded"></div>
                <div className="h-4 bg-sleep-gray rounded"></div>
                <div className="h-4 bg-sleep-gray rounded"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!user) return null;

  const bedtime = calculateOptimalBedtime(user.wakeTime, user.sleepDurationGoal);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Current Sleep Status */}
      <Card className="bg-sleep-card border-sleep-border hover:border-sleep-blue transition-colors">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-sleep-text">Tonight's Sleep</h3>
            <div className="w-3 h-3 bg-sleep-success rounded-full pulse-soft"></div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sleep-light-gray">Bedtime</span>
              <span className="text-sleep-text font-medium">{formatTime(bedtime)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sleep-light-gray">Wake Time</span>
              <span className="text-sleep-text font-medium">{formatTime(user.wakeTime)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sleep-light-gray">Sleep Duration</span>
              <span className="text-sleep-success font-medium">{user.sleepDurationGoal}h 0m</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sleep Quality */}
      <Card className="bg-sleep-card border-sleep-border hover:border-sleep-teal transition-colors">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-sleep-text mb-4">Sleep Quality</h3>
          <div className="relative w-24 h-24 mx-auto mb-4">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="rgb(55, 65, 81)"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="48"
                cy="48"
                r="40"
                stroke="rgb(6, 182, 212)"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray="251.2"
                strokeDashoffset="62.8"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-sleep-teal">85%</span>
            </div>
          </div>
          <p className="text-center text-sleep-light-gray text-sm">Last 7 days average</p>
        </CardContent>
      </Card>

      {/* Smart Alarm */}
      <Card className="bg-sleep-card border-sleep-border hover:border-sleep-warning transition-colors">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-sleep-text">Smart Alarm</h3>
            <Switch checked={user.smartAlarmEnabled} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Clock className="text-sleep-warning h-4 w-4" />
              <span className="text-sleep-light-gray text-sm">
                Window: {formatTime(user.wakeTime, -15)} - {formatTime(user.wakeTime, 15)}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Volume2 className="text-sleep-warning h-4 w-4" />
              <span className="text-sleep-light-gray text-sm">
                {user.alarmSound === "gentle-waves" ? "Gentle Ocean Waves" : user.alarmSound}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SleepStatusCards;