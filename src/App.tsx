import { useEffect, useMemo, useState } from 'react';
import Layout from './components/Layout';
import StreakCalendar from './components/StreakCalendar';
import NotesPanel from './components/NotesPanel';
import ProgressChart from './components/ProgressChart';
import TopicPage from './components/TopicPage';

type View = 'dashboard' | 'progress' | 'calendar' | 'notes' | 'topic';

interface ProblemItem {
  id: string | number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  companies: string[];
  problemLink: string;
  solutionLink: string;
  solved: boolean;
}

export function App() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [selectedTopic, setSelectedTopic] = useState('Arrays');

  const defaultProblems: ProblemItem[] = [
    { id: 1, title: 'Two Sum', difficulty: 'Easy', topic: 'Arrays', companies: ['Amazon', 'Google'], problemLink: 'https://leetcode.com/problems/two-sum/', solutionLink: 'https://leetcode.com/problems/two-sum/solutions/', solved: true },
    { id: 2, title: 'Binary Search', difficulty: 'Easy', topic: 'Binary Search', companies: ['Microsoft'], problemLink: 'https://leetcode.com/problems/binary-search/', solutionLink: 'https://leetcode.com/problems/binary-search/solutions/', solved: true },
    { id: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', topic: 'Strings', companies: ['Adobe'], problemLink: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/', solutionLink: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/solutions/', solved: false },
    { id: 4, title: 'Subsets', difficulty: 'Medium', topic: 'Recursion & Backtracking', companies: ['Meta'], problemLink: 'https://leetcode.com/problems/subsets/', solutionLink: 'https://leetcode.com/problems/subsets/solutions/', solved: false },
    { id: 5, title: 'Reverse Linked List', difficulty: 'Easy', topic: 'Linked List', companies: ['Amazon'], problemLink: 'https://leetcode.com/problems/reverse-linked-list/', solutionLink: 'https://leetcode.com/problems/reverse-linked-list/solutions/', solved: true },
    { id: 6, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack & Queue', companies: ['Google'], problemLink: 'https://leetcode.com/problems/valid-parentheses/', solutionLink: 'https://leetcode.com/problems/valid-parentheses/solutions/', solved: true },
    { id: 7, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', topic: 'Binary Trees', companies: ['LinkedIn'], problemLink: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/', solutionLink: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/solutions/', solved: true },
    { id: 8, title: 'Validate Binary Search Tree', difficulty: 'Medium', topic: 'Binary Search Trees', companies: ['Apple'], problemLink: 'https://leetcode.com/problems/validate-binary-search-tree/', solutionLink: 'https://leetcode.com/problems/validate-binary-search-tree/solutions/', solved: false },
    { id: 9, title: 'Kth Largest Element in an Array', difficulty: 'Medium', topic: 'Heaps', companies: ['Uber'], problemLink: 'https://leetcode.com/problems/kth-largest-element-in-an-array/', solutionLink: 'https://leetcode.com/problems/kth-largest-element-in-an-array/solutions/', solved: false },
    { id: 10, title: 'Implement Trie (Prefix Tree)', difficulty: 'Medium', topic: 'Trie', companies: ['ByteDance'], problemLink: 'https://leetcode.com/problems/implement-trie-prefix-tree/', solutionLink: 'https://leetcode.com/problems/implement-trie-prefix-tree/solutions/', solved: false },
    { id: 11, title: 'Number of Islands', difficulty: 'Medium', topic: 'Graphs', companies: ['Google', 'Amazon'], problemLink: 'https://leetcode.com/problems/number-of-islands/', solutionLink: 'https://leetcode.com/problems/number-of-islands/solutions/', solved: false },
    { id: 12, title: 'Climbing Stairs', difficulty: 'Easy', topic: 'Dynamic Programming', companies: ['Adobe'], problemLink: 'https://leetcode.com/problems/climbing-stairs/', solutionLink: 'https://leetcode.com/problems/climbing-stairs/solutions/', solved: true },
    { id: 13, title: 'Jump Game', difficulty: 'Medium', topic: 'Greedy', companies: ['PayPal'], problemLink: 'https://leetcode.com/problems/jump-game/', solutionLink: 'https://leetcode.com/problems/jump-game/solutions/', solved: false }
  ];

  const [allProblems, setAllProblems] = useState<ProblemItem[]>(defaultProblems);

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');
        const response = await fetch(`${apiBase}/problems`);

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
          return;
        }

        const mapped: ProblemItem[] = data.map((problem) => ({
          id: problem._id,
          title: problem.title,
          difficulty: problem.difficulty || 'Medium',
          topic: problem.topic,
          companies: problem.companies || [],
          problemLink: problem.problemLink,
          solutionLink: problem.solutionLink || '',
          solved: false
        }));

        setAllProblems(mapped);
      } catch (error) {
        return;
      }
    };

    fetchProblems();
  }, []);

  const selectedTopicProblems = useMemo(
    () => allProblems.filter((problem) => problem.topic === selectedTopic),
    [allProblems, selectedTopic]
  );

  const handleNavigate = (view: 'dashboard' | 'progress' | 'calendar' | 'notes') => {
    setActiveView(view);
  };

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    setActiveView('topic');
  };

  // Handle opening problem link
  const handleSolveProblem = (link: string) => {
    window.open(link, '_blank');
  };

  const handleViewSolution = () => {
    window.open('https://leetcode.com/problems/two-sum/solutions/', '_blank');
  };

  const handleWriteNotes = () => {
    setActiveView('notes');
  };

  const handleRandomProblem = () => {
    const randomIndex = Math.floor(Math.random() * allProblems.length);
    setSelectedTopic(allProblems[randomIndex].topic);
    setActiveView('topic');
  };

  const handleResetProgress = () => {
    setActiveView('dashboard');
  };

  const renderMainContent = () => {
    if (activeView === 'progress') {
      return <ProgressChart />;
    }

    if (activeView === 'calendar') {
      return <StreakCalendar />;
    }

    if (activeView === 'notes') {
      return <NotesPanel />;
    }

    if (activeView === 'topic') {
      return (
        <TopicPage
          topic={selectedTopic}
          problems={selectedTopicProblems}
          onOpenNotes={handleWriteNotes}
        />
      );
    }

    return (
      <>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Stats and Today's Problem */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
                <div className="flex items-center">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 mr-4">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-purple-200 text-sm">Current Streak</p>
                    <p className="text-2xl font-bold text-white">5 days 🔥</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
                <div className="flex items-center">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 mr-4">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-purple-200 text-sm">Total Solved</p>
                    <p className="text-2xl font-bold text-white">42 problems</p>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
                <div className="flex items-center">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 mr-4">
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-purple-200 text-sm">Today's Problem</p>
                    <p className="text-lg font-bold text-white truncate max-w-[180px]">Two Sum</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Today's Problem */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-white">Today's Problem</h2>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-300">
                  Easy
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">Two Sum</h3>
              <p className="text-purple-200 mb-4">Topic: Arrays</p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-purple-500/20 text-purple-200 rounded-full text-sm">
                  Amazon
                </span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-200 rounded-full text-sm">
                  Google
                </span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-200 rounded-full text-sm">
                  Apple
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => handleSolveProblem('https://leetcode.com/problems/two-sum/')}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Solve Problem
                </button>
                <button
                  onClick={handleViewSolution}
                  className="px-6 py-3 bg-white/10 backdrop-blur-lg border border-white/20 text-white font-medium rounded-xl hover:bg-white/20 transition-all duration-300"
                >
                  View Solution
                </button>
                <button
                  onClick={handleWriteNotes}
                  className="px-6 py-3 bg-white/10 backdrop-blur-lg border border-white/20 text-white font-medium rounded-xl hover:bg-white/20 transition-all duration-300"
                >
                  Write Notes
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Calendar and Quick Actions */}
          <div className="space-y-6">
            <StreakCalendar />

            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 shadow-lg">
              <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleWriteNotes}
                  className="p-4 bg-gradient-to-br from-purple-600/50 to-indigo-600/50 backdrop-blur-lg border border-white/20 rounded-xl text-white font-medium hover:from-purple-600 hover:to-indigo-600 transition-all duration-300"
                >
                  Add Notes
                </button>
                <button
                  onClick={() => setActiveView('calendar')}
                  className="p-4 bg-gradient-to-br from-cyan-600/50 to-blue-600/50 backdrop-blur-lg border border-white/20 rounded-xl text-white font-medium hover:from-cyan-600 hover:to-blue-600 transition-all duration-300"
                >
                  View Calendar
                </button>
                <button
                  onClick={handleRandomProblem}
                  className="p-4 bg-gradient-to-br from-green-600/50 to-emerald-600/50 backdrop-blur-lg border border-white/20 rounded-xl text-white font-medium hover:from-green-600 hover:to-emerald-600 transition-all duration-300"
                >
                  Random Problem
                </button>
                <button
                  onClick={handleResetProgress}
                  className="p-4 bg-gradient-to-br from-amber-600/50 to-orange-600/50 backdrop-blur-lg border border-white/20 rounded-xl text-white font-medium hover:from-amber-600 hover:to-orange-600 transition-all duration-300"
                >
                  Reset Progress
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full Width Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <NotesPanel />
          <ProgressChart />
        </div>
      </>
    );
  };

  return (
    <Layout
      activeView={activeView === 'topic' ? 'dashboard' : activeView}
      onNavigate={handleNavigate}
      selectedTopic={selectedTopic}
      onTopicSelect={handleTopicSelect}
    >
      {renderMainContent()}
    </Layout>
  );
}
