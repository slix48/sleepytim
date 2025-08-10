import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Thermometer, Lightbulb, Volume2, Droplets, CheckCircle, AlertTriangle } from "lucide-react";

const EnvironmentChecker = () => {
  const environmentData = {
    temperature: 67,
    blueLight: "high",
    noiseLevel: 25,
    humidity: 35,
  };

  const checks = [
    {
      icon: Thermometer,
      title: "Temperature",
      description: "Optimal: 65-68°F (18-20°C)",
      value: `${environmentData.temperature}°F`,
      status: environmentData.temperature >= 65 && environmentData.temperature <= 68 ? "good" : "warning",
      color: "sleep-blue",
    },
    {
      icon: Lightbulb,
      title: "Blue Light",
      description: "Reduce 2 hours before bed",
      value: environmentData.blueLight,
      status: environmentData.blueLight === "low" ? "good" : "warning",
      color: "sleep-warning",
    },
    {
      icon: Volume2,
      title: "Noise Level",
      description: "Ideal: <30 dB",
      value: `${environmentData.noiseLevel} dB`,
      status: environmentData.noiseLevel <= 30 ? "good" : "warning",
      color: "sleep-teal",
    },
    {
      icon: Droplets,
      title: "Humidity",
      description: "Optimal: 40-60%",
      value: `${environmentData.humidity}%`,
      status: environmentData.humidity >= 40 && environmentData.humidity <= 60 ? "good" : "warning",
      color: "sleep-blue",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {checks.map((check, index) => (
        <Card key={index} className="bg-sleep-bg border-sleep-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 bg-${check.color}/20 rounded-xl flex items-center justify-center`}>
                  <check.icon className={`text-${check.color} h-5 w-5`} />
                </div>
                <div>
                  <h5 className="text-sleep-text font-medium">{check.title}</h5>
                  <p className="text-sleep-light-gray text-sm">{check.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`text-sm font-medium ${
                  check.status === "good" ? "text-sleep-success" : "text-sleep-warning"
                }`}>
                  {check.value}
                </span>
                {check.status === "good" ? (
                  <CheckCircle className="text-sleep-success h-5 w-5" />
                ) : (
                  <AlertTriangle className="text-sleep-warning h-5 w-5" />
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default EnvironmentChecker;
