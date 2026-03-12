export default function ProgressChart() {
  // Mock data - in a real app this would come from props or API
  const difficultyData = [
    { level: 'Easy', solved: 15, total: 20, color: 'bg-green-500' },
    { level: 'Medium', solved: 20, total: 40, color: 'bg-yellow-500' },
    { level: 'Hard', solved: 7, total: 25, color: 'bg-red-500' }
  ];

  const topicData = [
    { topic: 'Arrays', solved: 8, total: 10, color: 'bg-blue-500' },
    { topic: 'Binary Search', solved: 5, total: 7, color: 'bg-purple-500' },
    { topic: 'Strings', solved: 6, total: 8, color: 'bg-cyan-500' },
    { topic: 'Linked List', solved: 4, total: 6, color: 'bg-pink-500' },
    { topic: 'Trees', solved: 3, total: 5, color: 'bg-amber-500' },
    { topic: 'Graphs', solved: 2, total: 6, color: 'bg-emerald-500' },
    { topic: 'DP', solved: 1, total: 5, color: 'bg-rose-500' }
  ];

  return (
    <div className="space-y-6">
      {/* Difficulty Progress */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
        <h2 className="text-xl font-bold text-white mb-4">Progress by Difficulty</h2>
        <div className="space-y-4">
          {difficultyData.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span className={`${item.level === 'Easy' ? 'text-green-300' : item.level === 'Medium' ? 'text-yellow-300' : 'text-red-300'} font-medium`}>
                  {item.level}
                </span>
                <span className="text-white">{item.solved}/{item.total}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2.5">
                <div 
                  className={`${item.color} h-2.5 rounded-full`} 
                  style={{width: `${(item.solved / item.total) * 100}%`}}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Topic Progress */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
        <h2 className="text-xl font-bold text-white mb-4">Progress by Topic</h2>
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
          {topicData.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span className="text-purple-200 text-sm">{item.topic}</span>
                <span className="text-white text-sm">{item.solved}/{item.total}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className={`${item.color} h-2 rounded-full`} 
                  style={{width: `${(item.solved / item.total) * 100}%`}}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}