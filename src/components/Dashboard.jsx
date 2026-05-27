import React from 'react';
import { Activity, Award, Sparkles, Clock } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard({ wakeUpTime, sleepDuration, schedules }) {
  
  // Calculate sleep fulfillment score (ideal is 7.5 hours)
  const calculateSleepScore = () => {
    const ratio = sleepDuration / 7.5;
    return Math.min(Math.round(ratio * 100), 100);
  };

  const score = calculateSleepScore();

  // "How many hours left to ideal sleep (7.5h)"
  const idealDifference = 7.5 - sleepDuration;
  const hoursLeftText = idealDifference > 0 
    ? `理想まであと ${idealDifference.toFixed(1)} 時間不足`
    : idealDifference < 0
      ? `理想より ${Math.abs(idealDifference).toFixed(1)} 時間多め (十分)`
      : '理想的な睡眠時間です！';

  // Calculate morning buffer (time between wakeUpTime and earliest schedule)
  const timeToMinutes = (timeStr) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const getEarliestSchedule = () => {
    if (schedules.length === 0) return null;
    return [...schedules].sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time))[0];
  };

  const earliestSchedule = getEarliestSchedule();
  
  const getMorningBufferText = () => {
    if (!earliestSchedule) return '予定なし (マイペースに準備可能)';
    
    const wakeMin = timeToMinutes(wakeUpTime);
    const eventMin = timeToMinutes(earliestSchedule.time);
    const diff = eventMin - wakeMin;
    
    if (diff < 0) return '予定開始時刻が起床時間を過ぎています';
    
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    
    if (h > 0) {
      return `${h}時間${m > 0 ? `${m}分` : ''}の余裕あり`;
    }
    return `${m}分しかありません (超タイト)`;
  };

  // Get dynamic sleep tips based on schedule and sleep duration
  const getSleepTips = () => {
    const tips = [];
    
    if (sleepDuration < 6) {
      tips.push('睡眠時間が短いため、昼休みに15〜20分程度の昼寝（パワーナップ）を挟むとパフォーマンスが回復します。');
    } else {
      tips.push('7.5時間の十分な睡眠時間が確保されています。朝起きたらまずは太陽の光を浴びて体内時計をリセットしましょう。');
    }
    
    if (earliestSchedule && earliestSchedule.type === 'early') {
      tips.push('明日は朝が早いため、スマートフォンの画面を見るのは就寝30分前までにして脳への刺激を抑えましょう。');
    }
    
    if (schedules.length > 3) {
      tips.push('明日は予定が多く多忙な一日になりそうです。ハーブティーを飲むか、軽いストレッチで入眠をスムーズに。');
    }

    if (tips.length === 0) {
      tips.push('快眠のために、ぬるめの入浴（38〜40度）を就寝90分前に済ませるのが最適です。');
    }

    return tips;
  };

  const tips = getSleepTips();

  // SVG parameters for circular indicator
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="glass-card">
      <h2 className="dashboard-title">
        <Activity size={22} />
        睡眠スコア & 分析
      </h2>

      <div className="dashboard-stats">
        <div className="stat-box" id="stat-sleep-debt">
          <span className="stat-label">睡眠状況評価</span>
          <span className="stat-value">
            {sleepDuration} <small>時間 / 7.5h 理想</small>
          </span>
          <span className="stat-label" style={{ fontSize: '0.75rem', marginTop: '2px', color: idealDifference > 0 ? 'var(--accent-warning)' : 'var(--accent-success)' }}>
            {hoursLeftText}
          </span>
        </div>

        <div className="stat-box" id="stat-morning-buffer">
          <span className="stat-label">朝のゆとり</span>
          <span className="stat-value" style={{ fontSize: '1.25rem' }}>
            <Clock size={16} style={{ marginRight: '6px', color: 'var(--accent-secondary)' }} />
            {earliestSchedule ? earliestSchedule.time : 'ゆったり'}
          </span>
          <span className="stat-label" style={{ fontSize: '0.75rem', marginTop: '2px' }}>
            {getMorningBufferText()}
          </span>
        </div>
      </div>

      <div className="sleep-score-container">
        <div className="circular-progress">
          <svg>
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-primary)" />
                <stop offset="100%" stopColor="var(--accent-secondary)" />
              </linearGradient>
            </defs>
            <circle className="circle-bg" cx="50" cy="50" r={radius} />
            <circle 
              className="circle-fg" 
              cx="50" 
              cy="50" 
              r={radius} 
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <div className="progress-text" id="sleep-score-percent">{score}%</div>
        </div>

        <div className="progress-info">
          <span className="progress-title">睡眠習慣充足率</span>
          <span className="progress-desc" id="sleep-score-desc">
            目標睡眠時間に対する達成度です。{score >= 90 ? '大変素晴らしい目標設定です。すっきりとした一日を迎えられます。' : '少し睡眠時間が少なめかもしれません。日中の体調に気をつけてください。'}
          </span>
        </div>
      </div>

      <div className="tips-container">
        <div className="tips-header">
          <Sparkles size={16} />
          明日に向けた快眠アドバイス
        </div>
        <ul className="tips-list" id="sleep-tips-list">
          {tips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
