export default function StreakCalendar() {
  // Generate mock data for the calendar
  const currentDate = new Date();
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  // Create array of days
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  
  // Create empty slots for days before the first day of the month
  const emptyDays = Array.from({ length: firstDayOfMonth }, (_, i) => i);
  
  // Mock streak data (in a real app, this would come from the backend)
  const streakData = [
    { day: 1, solved: true },
    { day: 2, solved: true },
    { day: 3, solved: false },
    { day: 4, solved: true },
    { day: 5, solved: true },
    { day: 6, solved: true },
    { day: 7, solved: false },
    { day: 8, solved: true },
    { day: 9, solved: true },
    { day: 10, solved: true },
    { day: 11, solved: true },
    { day: 12, solved: false },
    { day: 13, solved: true },
    { day: 14, solved: true },
    { day: 15, solved: true },
  ];

  const getDayStatus = (day: number) => {
    const data = streakData.find(d => d.day === day);
    return data ? data.solved : false;
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Streak Calendar</h2>
        <div className="flex items-center">
          <span className="text-2xl font-bold text-white mr-2">7</span>
          <span className="text-purple-200">days 🔥</span>
        </div>
      </div>
      
      <div className="mb-4">
        <div className="grid grid-cols-7 gap-1 text-center">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-xs text-purple-300 py-2">{day}</div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {emptyDays.map(day => (
          <div key={`empty-${day}`} className="h-10"></div>
        ))}
        
        {days.map(day => {
          const solved = getDayStatus(day);
          const isToday = day === currentDate.getDate();
          
          return (
            <div 
              key={day} 
              className={`h-10 flex items-center justify-center rounded-lg ${
                isToday 
                  ? 'bg-purple-500 text-white' 
                  : solved 
                    ? 'bg-green-500/20 text-green-300' 
                    : 'bg-white/5 text-gray-400'
              }`}
            >
              {day}
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 flex items-center justify-between text-sm">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-500/20 rounded-sm mr-2"></div>
          <span className="text-purple-200">Solved</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-white/5 rounded-sm mr-2"></div>
          <span className="text-purple-200">Not solved</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 bg-purple-500 rounded-sm mr-2"></div>
          <span className="text-purple-200">Today</span>
        </div>
      </div>
    </div>
  );
}