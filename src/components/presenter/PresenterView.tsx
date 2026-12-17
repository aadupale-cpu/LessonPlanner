import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeckStore } from '../../store/deckStore';
import { Block, BlockType } from '../../types/deck';

interface TimerPreset {
  minutes: number;
  label: string;
}

interface Team {
  id: string;
  name: string;
  score: number;
}

interface StudentPicker {
  names: string[];
  selected: string | null;
}

const TimerPresets: TimerPreset[] = [
  { minutes: 1, label: '1 min' },
  { minutes: 3, label: '3 min' },
  { minutes: 5, label: '5 min' },
  { minutes: 10, label: '10 min' },
];

const PresenterView = () => {
  const { slides, currentSlideIndex } = useDeckStore();
  const [showHUD, setShowHUD] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(5);
  const [timerRef] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [teams, setTeams] = useState<Team[]>([
    { id: 'team-1', name: 'Team A', score: 0 },
    { id: 'team-2', name: 'Team B', score: 0 },
  ]);
  const [studentNames, setStudentNames] = useState<string[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  
  // Navigate left
  const goLeft = useCallback(() => {
    if (currentSlideIndex > 0) {
      // Could add animation logic here
    }
  }, [currentSlideIndex]);
  
  // Navigate right
  const goRight = useCallback(() => {
    if (currentSlideIndex < slides.length - 1) {
      // Could add animation logic here
    }
  }, [currentSlideIndex, slides.length]);
  
  // Start timer
  const startTimer = useCallback((minutes: number) => {
    setTimerMinutes(minutes);
    if (timerRef) clearTimeout(timerRef);
    const newRef = setTimeout(() => {
      // Timer expired
      setTimerMinutes(0);
    }, minutes * 60 * 1000);
    return newRef;
  }, []);
  
  // Pick random student
  const pickRandomStudent = useCallback(() => {
    if (studentNames.length === 0) return;
    const randomIndex = Math.floor(Math.random() * studentNames.length);
    setSelectedStudent(studentNames[randomIndex]);
  }, [studentNames]);
  
  // Reset timer
  const resetTimer = useCallback(() => {
    if (timerRef) clearTimeout(timerRef);
    setTimerMinutes(5);
  }, []);
  
  return (
    <div className="min-h-screen w-full bg-gray-950 text-white overflow-hidden" style={{ transition: 'margin-left 0.3s ease' }}>
      {/* Slide Area */}
      <div className="flex w-full" style={{ height: 'calc(100vh - 160px)' }}>
        {slides.map((slide, index) => (
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: index === 0 ? 0 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: index === slides.length - 1 ? 100 : 0 }}
            className="w-full h-full flex items-center justify-center p-4"
            style={{ transition: 'opacity 0.5s ease, transform 0.5s ease' }}
          >
            {/* Render slide blocks */}
            <div className="max-w-2xl mx-auto text-left" style={{ width: '100%' }}>
              {slide.blocks.map((block) => (
                <div key={block.id} className="mb-6" style={{ fontSize: block.type === 'code' ? '0.875rem' : '1.125rem' }}>
                  {/* Text blocks */}
                  {block.type === 'text' && (
                    <div dangerouslySetInnerHTML={{ __html: block.content }} />
                  )}
                  {/* Quiz blocks */}
                  {block.type === 'quiz' && (
                    <div className="space-y-3" style={{ maxWidth: '600px', margin: '0 auto' }}>
                      {block.options?.map((opt) => (
                        <div
                          key={opt.id}
                          className={
                            `rounded-lg border p-3 cursor-pointer transition-colors duration-200 $:
                              ${selectedStudent === opt.label ? 'bg-champagne-gold/20' : 'bg-white'}`}
                          onClick={() => setSelectedStudent(opt.label)}
                        >
                          <span className="font-medium">{opt.label}</span>
                          {opt.isCorrect && <span className="ml-2 text-xs text-champagne-gold">✓ Correct</span>}
                        </div>
                      ))}
                    </div>
                  )}
                  {/* Image blocks */}
                  {block.type === 'image' && (
                    <img
                      src={block.src || ''}
                      alt={block.alt || ''}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                  )}
                  {/* Code blocks */}
                  {block.type === 'code' && (
                    <pre className="bg-gray-800 p-4 rounded-lg text-sm overflow-x-auto" style={{ color: '#d4d4d4' }}>
                      <code className="text-yellow-400">{block.code || ''}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
        {AnimatePresence}
      </div>
      
      {/* Collapsible HUD */}
      <div className="fixed bottom-4 right-4 flex flex-col gap-2 transform transition-transform duration-300 $:
        ${showHUD ? 'translateX-0' : 'translateX-full'}`}
        onClick={() => setShowHUD(!showHUD)}
        cursor-pointer
      >
        <button className="bg-champagne-gold/20 text-champagne-gold px-3 py-2 rounded text-sm hover:bg-champagne-gold/30 transition-colors">
          🎮 HUD
        </button>
      </div>
      
      {/* HUD Content - visible when expanded */}
      {showHUD && (
        <div className="fixed bottom-4 right-0 w-80 bg-gray-800/90 backdrop-blur-md border-l-2 border-champagne-gold/30 rounded-t-lg shadow-2xl max-h-screen overflow-y-auto p-4 transform transition-transform duration-300 $:
          ${showHUD ? 'translateX-full' : 'translateX-0'}`}
        >
          {/* Countdown Timer */}
          <div className="mb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem' }}">
            <h3 className="text-sm font-medium text-champagne-gold mb-2">Timer</h3>
            <div className="space-y-2" style={{ maxWidth: '180px' }}>
              {TimerPresets.map((preset) => (
                <button
                  key={preset.minutes}
                  className={
                    `w-full justify-center px-3 py-1.5 rounded text-sm font-medium $:
                      ${timerMinutes === preset.minutes ? 'bg-champagne-gold/20 text-champagne-gold border border-champagne-gold/30' : 'text-gray-400 hover:text-white transition-colors'}`}
                  onClick={() => setTimerMinutes(preset.minutes)}
                >
                  {preset.label}
                </button>
              ))}
              <button
                className="w-full justify-center px-3 py-1.5 rounded text-sm font-medium text-gray-400 hover:text-white transition-colors"
                onClick={() => setTimerMinutes(0)}
              >
                Custom
              </button>
            </div>
            {timerMinutes > 0 && (
              <div className="mt-2 text-xl font-bold text-champagne-gold" style={{ fontFamily: 'monospace' }}>
                {timerMinutes}:00
              </div>
            )}
            {timerMinutes === 0 && (
              <p className="text-xs text-sage-400">Time's up!</p>
              )
            )}
          </div>
          
          {/* Team Scoreboard */}
          <div className="mt-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem' }}">
            <h3 className="text-sm font-medium text-champagne-gold mb-3">Scoreboard</h3>
            {teams.map((team) => (
              <div key={team.id} className="flex items-center justify-between p-2 rounded bg-champagne-gold/5 mb-2" style={{ fontSize: '0.875rem' }}>
                <span className="font-medium">{team.name}</span>
                <div className="flex items-center gap-2" style={{ fontSize: '1.25rem' }}>
                  <button
                    onClick={() => {
                      const newTeams = teams.map((t) =>
                        t.id === team.id ? { ...t, score: Math.max(0, t.score - 1) } : t
                      );
                      setTeams(newTeams);
                    }}
                    className="text-red-400 hover:text-red-300"
                  >
                    -
                  </button>
                  <span className="mx-2">{team.score}</span>
                  <button
                    onClick={() => {
                      const newTeams = teams.map((t) =>
                        t.id === team.id ? { ...t, score: t.score + 1 } : t
                      );
                      setTeams(newTeams);
                    }}
                    className="text-green-400 hover:text-green-300"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
            {teams.length < 4 && (
              <button
                onClick={() => {
                  const newTeams = [...teams, { id: `team-${3}`, name: `Team C`, score: 0 }];
                  setTeams(newTeams);
                }}
                className="w-full justify-center px-3 py-1.5 rounded text-sm font-medium text-champagne-gold/30 hover:bg-champagne-gold/20 transition-colors mb-2"
              >
                Add Team D
              </button>
            )}
          </div>
          
          {/* Random Student Picker */}
          <div className="mt-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.75rem' }}">
            <h3 className="text-sm font-medium text-champagne-gold mb-3">Student Picker</h3>
            <div className="space-y-2" style={{ maxHeight: '200px', overflowY: 'auto' }}>
              {studentNames.map((name) => (
                <div
                  key={name}
                  className={
                    `p-2 rounded bg-champagne-gold/5 $:
                      ${selectedStudent === name ? 'border-champagne-gold/30' : ''}`}
                  onClick={() => pickRandomStudent()}
                >
                  <span className="font-medium">{name}</span>
                </div>
              ))}
              <div className="p-2 rounded bg-champagne-gold/5 cursor-pointer text-sm text-champagne-gold hover:bg-champagne-gold/10 transition-colors" onClick={() => pickRandomStudent()}>
                Spin
              </div>
            </div>
            {selectedStudent && (
              <p className="mt-2 text-sm text-champagne-gold">{selectedStudent} selected!</p>
              )
            )}
            <input
              type="text"
              placeholder="Add student name"
              className="w-full px-3 py-1.5 rounded border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-champagne-gold/30"
              onChange={(e) => setStudentNames((prev) => [...prev, e.target.value].filter((n, i, self) => self.indexOf(n) === i))}
              disabled={timerMinutes > 0}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default PresenterView;
