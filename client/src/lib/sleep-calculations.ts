export function calculateOptimalBedtime(wakeTime: string, sleepDurationGoal: number): string {
  const [hours, minutes] = wakeTime.split(':').map(Number);
  const wakeTimeMinutes = hours * 60 + minutes;
  const sleepDurationMinutes = sleepDurationGoal * 60;
  const bedtimeMinutes = wakeTimeMinutes - sleepDurationMinutes;
  
  // Handle day boundary crossing
  const adjustedBedtimeMinutes = bedtimeMinutes < 0 ? 1440 + bedtimeMinutes : bedtimeMinutes;
  
  const bedtimeHours = Math.floor(adjustedBedtimeMinutes / 60);
  const bedtimeRemainingMinutes = adjustedBedtimeMinutes % 60;
  
  return `${bedtimeHours.toString().padStart(2, '0')}:${bedtimeRemainingMinutes.toString().padStart(2, '0')}`;
}

export function formatTime(time: string, offsetMinutes: number = 0): string {
  const [hours, minutes] = time.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes + offsetMinutes;
  
  // Handle day boundary crossing
  const adjustedMinutes = totalMinutes < 0 ? 1440 + totalMinutes : totalMinutes % 1440;
  
  const newHours = Math.floor(adjustedMinutes / 60);
  const newMinutes = adjustedMinutes % 60;
  
  const period = newHours >= 12 ? 'PM' : 'AM';
  const displayHours = newHours === 0 ? 12 : newHours > 12 ? newHours - 12 : newHours;
  
  return `${displayHours}:${newMinutes.toString().padStart(2, '0')} ${period}`;
}

export function calculateSleepCycles(bedtime: string, wakeTime: string) {
  const [bedtimeHours, bedtimeMinutes] = bedtime.split(':').map(Number);
  const [wakeHours, wakeMinutes] = wakeTime.split(':').map(Number);
  
  const bedtimeInMinutes = bedtimeHours * 60 + bedtimeMinutes;
  let wakeTimeInMinutes = wakeHours * 60 + wakeMinutes;
  
  // Handle overnight sleep
  if (wakeTimeInMinutes < bedtimeInMinutes) {
    wakeTimeInMinutes += 1440; // Add 24 hours
  }
  
  const totalSleepMinutes = wakeTimeInMinutes - bedtimeInMinutes;
  const cycles = Math.floor(totalSleepMinutes / 90); // 90-minute cycles
  
  return cycles;
}

export function getOptimalWakeWindows(wakeTime: string): Array<{ start: string; end: string; quality: string }> {
  const [hours, minutes] = wakeTime.split(':').map(Number);
  const baseMinutes = hours * 60 + minutes;
  
  return [
    {
      start: formatTime(wakeTime, -30),
      end: formatTime(wakeTime, -15),
      quality: "Good"
    },
    {
      start: formatTime(wakeTime, -15),
      end: formatTime(wakeTime, 0),
      quality: "Recommended"
    },
    {
      start: formatTime(wakeTime, 0),
      end: formatTime(wakeTime, 15),
      quality: "Good"
    }
  ];
}
