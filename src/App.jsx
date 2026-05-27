import React, { useState } from 'react';
import { Moon, Sparkles, BookOpen } from 'lucide-react';
import SleepCalculator from './components/SleepCalculator';
import ScheduleForm from './components/ScheduleForm';
import Dashboard from './components/Dashboard';
import './App.css';

export default function App() {
  // Application State
  const [wakeUpTime, setWakeUpTime] = useState('07:00');
  const [sleepDuration, setSleepDuration] = useState(7.5);
  
  // Initial demo schedules for quick visualization and understanding
  const [schedules, setSchedules] = useState([
    { id: 'demo-1', title: '大学の講義 (1限)', type: 'class', time: '09:00' },
    { id: 'demo-2', title: 'カフェでのバイト', type: 'work', time: '17:00' }
  ]);

  const handleAddSchedule = (newSchedule) => {
    setSchedules((prev) => [...prev, newSchedule]);
  };

  const handleDeleteSchedule = (id) => {
    setSchedules((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="app-container">
      <header>
        <div className="brand">
          <Moon className="brand-icon" />
          <h1>Somnus</h1>
        </div>
        <p className="subtitle">
          翌日の予定と起床時間から、あなたにとって最適な「何時に寝ればいいか」を導く睡眠プランナー
        </p>
      </header>

      <main className="dashboard-grid">
        {/* Left Side: Sleep Calculation & Schedule entry */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <SleepCalculator 
            wakeUpTime={wakeUpTime}
            onWakeUpTimeChange={setWakeUpTime}
            sleepDuration={sleepDuration}
            onSleepDurationChange={setSleepDuration}
            schedules={schedules}
          />
          
          <ScheduleForm 
            schedules={schedules}
            onAddSchedule={handleAddSchedule}
            onDeleteSchedule={handleDeleteSchedule}
          />
        </div>

        {/* Right Side: Analysis & Visual Dashboard */}
        <div>
          <Dashboard 
            wakeUpTime={wakeUpTime}
            sleepDuration={sleepDuration}
            schedules={schedules}
          />
        </div>
      </main>

      <footer>
        <p>
          &copy; {new Date().getFullYear()} Somnus - 睡眠習慣習慣化プロトタイプ. 
          Powered by React. 
          デザインと科学の融合で、すっきりとした朝を。
        </p>
      </footer>
    </div>
  );
}
