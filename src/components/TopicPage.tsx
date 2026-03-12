import { useState } from 'react';

interface Problem {
  id: number;
  title: string;
  difficulty: string;
  topic: string;
  companies: string[];
  problemLink: string;
  solutionLink: string;
  solved: boolean;
}

interface TopicPageProps {
  topic: string;
  problems: Problem[];
  onOpenNotes: () => void;
}

export default function TopicPage({ topic, problems, onOpenNotes }: TopicPageProps) {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter problems based on search term
  const filteredProblems = problems.filter(problem => 
    problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    problem.companies.some(company => company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  // Handle opening problem link
  const handleSolveProblem = (link: string) => {
    window.open(link, '_blank');
  };

  const handleOpenSolution = (link: string) => {
    if (!link) {
      return;
    }
    window.open(link, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">{topic}</h1>
          <p className="text-purple-200">Practice problems for {topic.toLowerCase()}</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search problems..."
              className="w-full rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg 
              className="absolute right-3 top-3.5 h-5 w-5 text-purple-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProblems.map(problem => (
            <div 
              key={problem.id} 
              className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg hover:bg-white/15 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-white">{problem.title}</h3>
                {problem.solved && (
                  <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded-full text-xs">
                    Solved
                  </span>
                )}
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  problem.difficulty === 'Easy' ? 'bg-green-500/20 text-green-300' :
                  problem.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-300' :
                  'bg-red-500/20 text-red-300'
                }`}>
                  {problem.difficulty}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-6">
                {problem.companies.slice(0, 3).map((company, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs">
                    {company}
                  </span>
                ))}
                {problem.companies.length > 3 && (
                  <span className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs">
                    +{problem.companies.length - 3} more
                  </span>
                )}
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => handleSolveProblem(problem.problemLink)}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-sm font-medium rounded-lg transition-all duration-300 transform hover:scale-105"
                >
                  Solve Problem
                </button>
                <button
                  onClick={() => handleOpenSolution(problem.solutionLink)}
                  className="px-4 py-2 bg-white/10 backdrop-blur-lg border border-white/20 text-white text-sm font-medium rounded-lg hover:bg-white/20 transition-all duration-300"
                >
                  Solution
                </button>
                <button
                  onClick={onOpenNotes}
                  className="px-4 py-2 bg-white/10 backdrop-blur-lg border border-white/20 text-white text-sm font-medium rounded-lg hover:bg-white/20 transition-all duration-300"
                >
                  Notes
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {filteredProblems.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-8 max-w-md mx-auto">
              <svg className="mx-auto h-12 w-12 text-purple-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-4 text-lg font-medium text-white">No problems found</h3>
              <p className="mt-2 text-purple-200">Try adjusting your search terms</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}