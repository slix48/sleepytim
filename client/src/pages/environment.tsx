import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Thermometer, Lightbulb, Volume2, Droplets, CheckCircle, AlertTriangle, Quote } from "lucide-react";

const Environment = () => {
  // Mock environment data - in a real app, this would come from sensors or user input
  const environmentData = {
    temperature: 67,
    blueLight: "high",
    noiseLevel: 25,
    humidity: 35,
  };

  const environmentChecks = [
    {
      icon: Thermometer,
      title: "Temperature",
      description: "Optimal: 65-68°F (18-20°C)",
      value: `${environmentData.temperature}°F`,
      status: environmentData.temperature >= 65 && environmentData.temperature <= 68 ? "good" : "warning",
      color: "sleep-blue",
      progress: 85,
    },
    {
      icon: Lightbulb,
      title: "Blue Light",
      description: "Reduce 2 hours before bed",
      value: environmentData.blueLight,
      status: environmentData.blueLight === "low" ? "good" : "warning",
      color: "sleep-warning",
      action: "Enable Night Mode",
    },
    {
      icon: Volume2,
      title: "Noise Level",
      description: "Ideal: <30 dB",
      value: `${environmentData.noiseLevel} dB`,
      status: environmentData.noiseLevel <= 30 ? "good" : "warning",
      color: "sleep-teal",
      actions: ["White Noise", "Adjust Volume"],
    },
    {
      icon: Droplets,
      title: "Humidity",
      description: "Optimal: 40-60%",
      value: `${environmentData.humidity}%`,
      status: environmentData.humidity >= 40 && environmentData.humidity <= 60 ? "good" : "warning",
      color: "sleep-blue",
      note: "Consider using a humidifier to improve air quality.",
    },
  ];

  const recommendations = [
    {
      title: "Blackout Curtains",
      description: "Block outside light for deeper sleep cycles.",
      impact: "High Impact",
      price: "$30-80",
      color: "sleep-blue",
    },
    {
      title: "White Noise Machine",
      description: "Mask disruptive sounds and improve sleep quality.",
      impact: "Recommended",
      price: "$25-60",
      color: "sleep-teal",
    },
    {
      title: "Blue Light Glasses",
      description: "Reduce blue light exposure from screens.",
      impact: "Quick Fix",
      price: "$15-40",
      color: "sleep-warning",
    },
  ];

  return (
    <div className="space-y-6 fade-in">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-sleep-text mb-4">
          Sleep Environment Setup
        </h2>
        <p className="text-sleep-light-gray text-lg">
          Optimize your bedroom for the perfect sleep conditions
        </p>
      </div>

      <Card className="bg-sleep-card border-sleep-border">
        <CardContent className="p-6 md:p-8">
          <h3 className="text-2xl font-bold text-sleep-text mb-6">Environment Setup</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Environment Checklist */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-sleep-text">Tonight's Environment Check</h4>
              
              {environmentChecks.map((check, index) => (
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
                    
                    {check.progress && (
                      <div className="w-full bg-sleep-gray rounded-full h-2">
                        <div 
                          className="bg-sleep-success h-2 rounded-full transition-all duration-1000"
                          style={{ width: `${check.progress}%` }}
                        ></div>
                      </div>
                    )}
                    
                    {check.action && (
                      <Button 
                        className={`w-full mt-3 bg-${check.color}/20 hover:bg-${check.color}/30 border border-${check.color}/30 text-${check.color}`}
                        variant="ghost"
                      >
                        {check.action}
                      </Button>
                    )}
                    
                    {check.actions && (
                      <div className="flex items-center space-x-2 mt-3">
                        <Button 
                          className={`flex-1 bg-${check.color}/20 hover:bg-${check.color}/30 border border-${check.color}/30 text-${check.color}`}
                          variant="ghost"
                        >
                          <Volume2 className="h-4 w-4 mr-2" />
                          {check.actions[0]}
                        </Button>
                        <Button 
                          variant="ghost"
                          size="icon"
                          className="bg-sleep-bg border-sleep-border text-sleep-light-gray hover:text-sleep-text"
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                    
                    {check.note && (
                      <p className="text-sleep-light-gray text-xs mt-3">{check.note}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Recommendations */}
            <div className="space-y-6">
              <h4 className="text-lg font-semibold text-sleep-text">Personalized Recommendations</h4>
              
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <Card key={index} className={`bg-gradient-to-br from-${rec.color}/10 to-${rec.color}/5 border-${rec.color}/20`}>
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className={`w-8 h-8 bg-${rec.color}/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-1`}>
                          <Lightbulb className={`text-${rec.color} text-sm h-4 w-4`} />
                        </div>
                        <div>
                          <h5 className="text-sleep-text font-medium mb-1">{rec.title}</h5>
                          <p className="text-sleep-light-gray text-sm mb-2">{rec.description}</p>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-sleep-success bg-sleep-success/20 px-2 py-1 rounded">
                              {rec.impact}
                            </span>
                            <span className={`text-xs text-${rec.color} bg-${rec.color}/20 px-2 py-1 rounded`}>
                              {rec.price}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Scientific Citation */}
              <Card className="bg-sleep-bg border-sleep-border">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-2">
                    <Quote className="text-sleep-light-gray text-sm mt-1 h-4 w-4" />
                    <div>
                      <p className="text-sleep-light-gray text-sm italic mb-2">
                        "Room temperature significantly affects the depth of REM sleep, with optimal temperatures 
                        between 65-68°F showing 23% improvement in sleep quality."
                      </p>
                      <cite className="text-xs text-sleep-blue">Sleep Research Society, 2023</cite>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Environment;
