import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Edit, Clock, Lightbulb } from "lucide-react";
import { calculateOptimalBedtime, formatTime, getOptimalWakeWindows } from "@/lib/sleep-calculations";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import PreSleepChecklist from "@/components/pre-sleep-checklist";
import SmartAlarm from "@/components/smart-alarm";
import type { User } from "@shared/schema";

const Schedule = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [wakeTime, setWakeTime] = useState("");
  const [sleepDuration, setSleepDuration] = useState("");
  const [alarmEnabled, setAlarmEnabled] = useState(true);
  const [alarmSound, setAlarmSound] = useState("gentle-waves");
  const { toast } = useToast();

  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const updateUser = useMutation({
    mutationFn: async (updates: Partial<User>) => {
      return apiRequest("PUT", "/api/user", updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      setIsEditing(false);
      toast({
        title: "Schedule Updated",
        description: "Your sleep schedule has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update your schedule. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleEdit = () => {
    if (user) {
      setWakeTime(user.wakeTime);
      setSleepDuration(user.sleepDurationGoal.toString());
      setIsEditing(true);
    }
  };

  const handleSave = () => {
    updateUser.mutate({
      wakeTime,
      sleepDurationGoal: parseFloat(sleepDuration),
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-sleep-gray rounded animate-pulse"></div>
        <Card className="bg-sleep-card border-sleep-border">
          <CardContent className="p-6 md:p-8">
            <div className="animate-pulse space-y-6">
              <div className="h-6 bg-sleep-gray rounded"></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="h-4 bg-sleep-gray rounded"></div>
                  <div className="h-10 bg-sleep-gray rounded"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 bg-sleep-gray rounded"></div>
                  <div className="h-40 bg-sleep-gray rounded"></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) return null;

  const bedtime = calculateOptimalBedtime(user.wakeTime, user.sleepDurationGoal);
  const wakeWindows = getOptimalWakeWindows(user.wakeTime);

  return (
    <div className="space-y-6 fade-in">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-sleep-text mb-4">
          Personalized Sleep Schedule
        </h2>
        <p className="text-sleep-light-gray text-lg">
          Optimize your sleep cycles for better rest and recovery
        </p>
      </div>

      <Card className="bg-sleep-card border-sleep-border">
        <CardContent className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-sleep-text">Your Sleep Schedule</h3>
            <Button
              variant="ghost"
              onClick={isEditing ? handleSave : handleEdit}
              disabled={updateUser.isPending}
              className="text-sleep-blue hover:text-sleep-teal"
            >
              <Edit className="h-4 w-4 mr-2" />
              {isEditing ? "Save" : "Edit"}
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Schedule Configuration */}
            <div className="space-y-6">
              <div>
                <Label className="text-sleep-light-gray text-sm font-medium mb-2">
                  Desired Wake Time
                </Label>
                <div className="relative">
                  {isEditing ? (
                    <Input
                      type="time"
                      value={wakeTime}
                      onChange={(e) => setWakeTime(e.target.value)}
                      className="bg-sleep-bg border-sleep-border text-sleep-text"
                    />
                  ) : (
                    <div className="w-full bg-sleep-bg border border-sleep-border rounded-xl px-4 py-3 text-sleep-text flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-sleep-light-gray" />
                      {formatTime(user.wakeTime)}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label className="text-sleep-light-gray text-sm font-medium mb-2">
                  Sleep Duration Goal
                </Label>
                {isEditing ? (
                  <Select value={sleepDuration} onValueChange={setSleepDuration}>
                    <SelectTrigger className="bg-sleep-bg border-sleep-border text-sleep-text">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7">7 hours</SelectItem>
                      <SelectItem value="7.5">7.5 hours</SelectItem>
                      <SelectItem value="8">8 hours</SelectItem>
                      <SelectItem value="8.5">8.5 hours</SelectItem>
                      <SelectItem value="9">9 hours</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="w-full bg-sleep-bg border border-sleep-border rounded-xl px-4 py-3 text-sleep-text">
                    {user.sleepDurationGoal} hours
                  </div>
                )}
              </div>

              <Card className="bg-sleep-bg border-sleep-border">
                <CardContent className="p-4">
                  <h4 className="text-sleep-text font-semibold mb-2">Optimal Bedtime Windows</h4>
                  <p className="text-sleep-light-gray text-sm mb-3">
                    Based on 90-minute sleep cycles for better REM quality
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 rounded-lg bg-sleep-success/20 border border-sleep-success/30">
                      <span className="text-sleep-text">{formatTime(bedtime)}</span>
                      <span className="text-sleep-success text-sm font-medium">Recommended</span>
                    </div>
                    {wakeWindows.map((window, index) => (
                      <div
                        key={index}
                        className={`flex justify-between items-center p-2 rounded-lg transition-colors cursor-pointer ${
                          window.quality === "Recommended"
                            ? "bg-sleep-success/20 border border-sleep-success/30"
                            : "hover:bg-sleep-card"
                        }`}
                      >
                        <span className="text-sleep-text">{window.start} - {window.end}</span>
                        <span className={`text-sm ${
                          window.quality === "Recommended" ? "text-sleep-success font-medium" : "text-sleep-light-gray"
                        }`}>
                          {window.quality}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sleep Cycle Visualization */}
            <div className="space-y-6">
              <Card className="bg-sleep-bg border-sleep-border">
                <CardContent className="p-4">
                  <h4 className="text-sleep-text font-semibold mb-4">Tonight's Sleep Cycles</h4>
                  <div className="space-y-3">
                    {[
                      { time: formatTime(bedtime), phase: "Deep", width: "75%", gradient: "from-sleep-blue to-sleep-teal" },
                      { time: formatTime(bedtime, 90), phase: "REM", width: "90%", gradient: "from-sleep-teal to-sleep-success" },
                      { time: formatTime(bedtime, 180), phase: "Deep", width: "80%", gradient: "from-sleep-blue to-sleep-teal" },
                      { time: formatTime(bedtime, 270), phase: "REM", width: "85%", gradient: "from-sleep-teal to-sleep-success" },
                      { time: formatTime(bedtime, 360), phase: "Light", width: "60%", gradient: "from-sleep-blue to-sleep-teal" },
                      { time: formatTime(user.wakeTime), phase: "Wake", width: "40%", gradient: "from-sleep-warning to-sleep-success" },
                    ].map((cycle, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <span className="text-sleep-light-gray text-xs w-16">{cycle.time}</span>
                        <div className="flex-1 h-4 bg-sleep-gray rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${cycle.gradient} rounded-full transition-all duration-1000`}
                            style={{ width: cycle.width }}
                          ></div>
                        </div>
                        <span className="text-sleep-light-gray text-xs w-12">{cycle.phase}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-sleep-blue/20 to-sleep-teal/20 border-sleep-blue/30">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Lightbulb className="text-sleep-warning h-5 w-5" />
                    <h5 className="text-sleep-text font-semibold">Science Tip</h5>
                  </div>
                  <p className="text-sleep-light-gray text-sm">
                    Waking up during light sleep phases (between cycles) helps you feel more refreshed and alert. 
                    Our smart alarm targets these optimal windows.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pre-Sleep Checklist */}
      <PreSleepChecklist />

      {/* Smart Alarm */}
      <SmartAlarm 
        wakeTime={user.wakeTime}
        isEnabled={alarmEnabled}
        alarmSound={alarmSound}
        onToggle={setAlarmEnabled}
        onSoundChange={setAlarmSound}
      />
    </div>
  );
};

export default Schedule;
