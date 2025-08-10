import { Card, CardContent } from "@/components/ui/card";

interface SleepCycleChartProps {
  bedtime: string;
  wakeTime: string;
}

const SleepCycleChart = ({ bedtime, wakeTime }: SleepCycleChartProps) => {
  const cycles = [
    { time: bedtime, phase: "Deep", width: "75%", gradient: "from-sleep-blue to-sleep-teal" },
    { time: "12:00 AM", phase: "REM", width: "90%", gradient: "from-sleep-teal to-sleep-success" },
    { time: "1:30 AM", phase: "Deep", width: "80%", gradient: "from-sleep-blue to-sleep-teal" },
    { time: "3:00 AM", phase: "REM", width: "85%", gradient: "from-sleep-teal to-sleep-success" },
    { time: "4:30 AM", phase: "Light", width: "60%", gradient: "from-sleep-blue to-sleep-teal" },
    { time: wakeTime, phase: "Wake", width: "40%", gradient: "from-sleep-warning to-sleep-success" },
  ];

  return (
    <Card className="bg-sleep-bg border-sleep-border">
      <CardContent className="p-4">
        <h4 className="text-sleep-text font-semibold mb-4">Tonight's Sleep Cycles</h4>
        <div className="space-y-3">
          {cycles.map((cycle, index) => (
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
  );
};

export default SleepCycleChart;
