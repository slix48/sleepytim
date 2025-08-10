import { Card, CardContent } from "@/components/ui/card";
import type { SleepLog } from "@shared/schema";

interface ProgressChartProps {
  sleepLogs: SleepLog[];
}

const ProgressChart = ({ sleepLogs }: ProgressChartProps) => {
  // Get last 7 days of data, filling in missing days
  const getLast7Days = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const log = sleepLogs.find(log => log.date === dateStr);
      const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
      
      days.push({
        day: dayName,
        date: dateStr,
        quality: log?.quality || 0,
        isToday: i === 0,
      });
    }
    
    return days;
  };

  const chartData = getLast7Days();
  const maxHeight = 120;

  return (
    <Card className="bg-sleep-bg border-sleep-border">
      <CardContent className="p-4">
        <h4 className="text-sleep-text font-semibold mb-4">Weekly Sleep Quality</h4>
        <div className="h-64 flex items-end justify-between space-x-2">
          {chartData.map((day, index) => {
            const height = day.quality > 0 ? (day.quality / 5) * maxHeight : 20;
            const isGoodQuality = day.quality >= 4;
            
            return (
              <div key={index} className="flex flex-col items-center space-y-2 flex-1">
                <div 
                  className="bg-sleep-blue/30 rounded-t w-full flex items-end"
                  style={{ height: `${maxHeight}px` }}
                >
                  <div 
                    className={`rounded-t w-full transition-all duration-1000 hover:opacity-80 ${
                      isGoodQuality ? "bg-sleep-success" : "bg-sleep-blue"
                    }`}
                    style={{ height: `${height}px` }}
                    title={`${day.day}: Quality ${day.quality}/5`}
                  ></div>
                </div>
                <span className={`text-xs ${
                  day.isToday ? "text-sleep-success font-medium" : "text-sleep-light-gray"
                }`}>
                  {day.isToday ? "Today" : day.day}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex items-center justify-center space-x-6 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-sleep-blue rounded"></div>
            <span className="text-sleep-light-gray">Good (3-4)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-sleep-success rounded"></div>
            <span className="text-sleep-light-gray">Excellent (5)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProgressChart;