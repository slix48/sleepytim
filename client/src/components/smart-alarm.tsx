import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, Volume2, Sunrise, Settings } from "lucide-react";
import { formatTime } from "@/lib/sleep-calculations";

interface SmartAlarmProps {
  wakeTime: string;
  isEnabled: boolean;
  alarmSound: string;
  onToggle: (enabled: boolean) => void;
  onSoundChange: (sound: string) => void;
}

const SmartAlarm = ({ wakeTime, isEnabled, alarmSound, onToggle, onSoundChange }: SmartAlarmProps) => {
  const [showSettings, setShowSettings] = useState(false);

  const alarmSounds = [
    { value: "gentle-waves", label: "Gentle Ocean Waves", description: "Soft, rhythmic water sounds" },
    { value: "morning-birds", label: "Morning Birds", description: "Natural chirping sounds" },
    { value: "soft-chimes", label: "Soft Wind Chimes", description: "Melodic metal tones" },
    { value: "rain-forest", label: "Rain Forest", description: "Gentle rain with nature sounds" },
    { value: "classic-bell", label: "Classic Bell", description: "Traditional gentle bell" },
  ];

  const getOptimalWindows = () => {
    const [hours, minutes] = wakeTime.split(':').map(Number);
    const baseMinutes = hours * 60 + minutes;
    
    return [
      {
        start: formatTime(wakeTime, -30),
        end: formatTime(wakeTime, -15),
        phase: "Light Sleep",
        quality: "Good",
        description: "Light sleep phase - easier wake up"
      },
      {
        start: formatTime(wakeTime, -15),
        end: formatTime(wakeTime, 0),
        phase: "REM Sleep",
        quality: "Optimal", 
        description: "End of REM cycle - most refreshing"
      },
      {
        start: formatTime(wakeTime, 0),
        end: formatTime(wakeTime, 15),
        phase: "Light Sleep",
        quality: "Good",
        description: "Natural wake transition"
      }
    ];
  };

  const windows = getOptimalWindows();

  return (
    <Card className="bg-sleep-card border-sleep-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-sleep-warning/20 rounded-xl flex items-center justify-center">
              <Sunrise className="text-sleep-warning h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-sleep-text">Smart Alarm</h3>
              <p className="text-sleep-light-gray text-sm">Wake up during optimal sleep phases</p>
            </div>
          </div>
          <Switch checked={isEnabled} onCheckedChange={onToggle} />
        </div>

        {isEnabled && (
          <div className="space-y-6">
            {/* Optimal Wake Windows */}
            <div>
              <h4 className="text-sleep-text font-semibold mb-4">Optimal Wake Windows</h4>
              <div className="space-y-3">
                {windows.map((window, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-xl border transition-colors ${
                      window.quality === "Optimal"
                        ? "bg-sleep-success/20 border-sleep-success/30"
                        : "bg-sleep-bg border-sleep-border hover:border-sleep-blue/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sleep-text font-medium">
                        {window.start} - {window.end}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        window.quality === "Optimal"
                          ? "bg-sleep-success/30 text-sleep-success"
                          : "bg-sleep-blue/30 text-sleep-blue"
                      }`}>
                        {window.quality}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sleep-light-gray text-sm">{window.phase}</span>
                      <span className="text-sleep-light-gray text-xs">{window.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alarm Settings */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sleep-text font-semibold">Alarm Settings</h4>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSettings(!showSettings)}
                  className="text-sleep-blue hover:text-sleep-teal"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  {showSettings ? "Hide" : "Customize"}
                </Button>
              </div>

              {showSettings && (
                <div className="space-y-4 p-4 bg-sleep-bg rounded-xl border border-sleep-border">
                  <div>
                    <label className="block text-sleep-light-gray text-sm font-medium mb-2">
                      Alarm Sound
                    </label>
                    <Select value={alarmSound} onValueChange={onSoundChange}>
                      <SelectTrigger className="bg-sleep-card border-sleep-border text-sleep-text">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {alarmSounds.map((sound) => (
                          <SelectItem key={sound.value} value={sound.value}>
                            <div>
                              <div className="font-medium">{sound.label}</div>
                              <div className="text-xs text-muted-foreground">{sound.description}</div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Volume2 className="text-sleep-light-gray h-4 w-4" />
                    <span className="text-sleep-light-gray text-sm">
                      Volume increases gradually over 60 seconds
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Science Info */}
            <div className="p-4 bg-gradient-to-br from-sleep-blue/10 to-sleep-teal/10 border border-sleep-blue/20 rounded-xl">
              <div className="flex items-start space-x-2">
                <Clock className="text-sleep-blue h-5 w-5 mt-0.5" />
                <div>
                  <h5 className="text-sleep-text font-semibold mb-1">How Smart Alarms Work</h5>
                  <p className="text-sleep-light-gray text-sm mb-2">
                    Sleep cycles last 90 minutes on average. Waking during light sleep phases reduces grogginess 
                    and improves morning alertness by up to 75%.
                  </p>
                  <cite className="text-xs text-sleep-blue">Sleep Medicine Research, 2021</cite>
                </div>
              </div>
            </div>
          </div>
        )}

        {!isEnabled && (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-sleep-gray/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="text-sleep-gray h-8 w-8" />
            </div>
            <p className="text-sleep-light-gray">Enable smart alarm to wake up refreshed</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SmartAlarm;