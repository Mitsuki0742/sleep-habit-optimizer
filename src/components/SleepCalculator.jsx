import React from 'react';
import { Moon, Clock, Flame, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import './SleepCalculator.css';

export default function SleepCalculator({ 
  wakeUpTime, 
  onWakeUpTimeChange, 
  sleepDuration, 
  onSleepDurationChange,
  schedules 
}) {
  
  // Convert HH:MM to total minutes
  const timeToMinutes = (timeStr) => {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
  };

  // Convert total minutes to HH:MM (24-hour style)
  const minutesToTime = (totalMinutes) => {
    let normalized = totalMinutes % 1440;
    if (normalized < 0) {
      normalized += 1440;
    }
    const hours = Math.floor(normalized / 60);
    const minutes = Math.round(normalized % 60);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  // Calculate recommended bedtime
  // Bedtime = WakeUpTime - SleepDuration - FallAsleepTime(15 mins)
  const calculateBedtime = () => {
    const wakeMin = timeToMinutes(wakeUpTime);
    const sleepMin = sleepDuration * 60;
    const fallAsleepMin = 15; // Average time to fall asleep
    
    const bedtimeMin = wakeMin - sleepMin - fallAsleepMin;
    return minutesToTime(bedtimeMin);
  };

  const bedtime = calculateBedtime();

  // Find the earliest event tomorrow
  const getEarliestSchedule = () => {
    if (schedules.length === 0) return null;
    
    return [...schedules].sort((a, b) => {
      return timeToMinutes(a.time) - timeToMinutes(b.time);
    })[0];
  };

  const earliestSchedule = getEarliestSchedule();

  // Evaluate the sleep quality and warning levels
  const getSleepStatus = () => {
    if (sleepDuration < 6) {
      return {
        level: 'danger',
        text: '睡眠時間が6時間未満です。日中の集中力や記憶力が低下しやすいため、極力7.5時間以上の睡眠を確保しましょう。',
        icon: AlertTriangle
      };
    }
    
    if (earliestSchedule) {
      const wakeMin = timeToMinutes(wakeUpTime);
      const eventMin = timeToMinutes(earliestSchedule.time);
      const prepTime = eventMin - wakeMin; // Minutes between waking up and first schedule

      if (prepTime < 60 && prepTime >= 0) {
        return {
          level: 'warning',
          text: `起床から最初の予定（${earliestSchedule.title} - ${earliestSchedule.time}）までが${prepTime}分しかありません！朝の準備や移動が非常に慌ただしくなります。もう30分早く起きるか、予定を調整することをお勧めします。`,
          icon: AlertTriangle
        };
      }
      
      if (prepTime < 0) {
        return {
          level: 'danger',
          text: `警告: 起床時間 (${wakeUpTime}) が、最初の予定「${earliestSchedule.title}」 (${earliestSchedule.time}) より遅く設定されています！起床時間を調整してください。`,
          icon: AlertTriangle
        };
      }
    }

    if (sleepDuration === 7.5) {
      return {
        level: 'success',
        text: '理想的な睡眠時間 (5サイクル) が設定されています。目覚めがスッキリしやすい最適な就寝時間です。',
        icon: CheckCircle
      };
    }

    return {
      level: 'info',
      text: '睡眠サイクルは90分(1.5時間)単位と言われています。6時間、7.5時間、9時間などに設定すると、よりすっきり目覚めることができます。',
      icon: Info
    };
  };

  const status = getSleepStatus();
  const StatusIcon = status.icon;

  // Cycle dots representation (90 min cycles)
  const totalCycles = Math.round(sleepDuration / 1.5);

  return (
    <div className="glass-card">
      <h2 className="calculator-title">
        <Moon size={22} />
        就寝時間シミュレーター
      </h2>

      <div className="inputs-row">
        <div className="input-group">
          <label htmlFor="wakeup-time-input" className="input-label">
            <Clock size={16} />
            希望の起床時間
          </label>
          <input
            id="wakeup-time-input"
            type="time"
            value={wakeUpTime}
            onChange={(e) => onWakeUpTimeChange(e.target.value)}
            className="input-field"
          />
        </div>

        <div className="slider-container">
          <div className="slider-header">
            <label htmlFor="sleep-duration-slider" className="input-label">
              <Flame size={16} />
              目標の睡眠時間
            </label>
            <span className="slider-value" id="sleep-duration-value">{sleepDuration} 時間</span>
          </div>
          <input
            id="sleep-duration-slider"
            type="range"
            min="5.0"
            max="9.5"
            step="0.5"
            value={sleepDuration}
            onChange={(e) => onSleepDurationChange(parseFloat(e.target.value))}
            className="range-slider"
            aria-valuenow={sleepDuration}
            aria-valuemin="5.0"
            aria-valuemax="9.5"
          />
        </div>
      </div>

      <div className="result-card">
        <div className="result-header">推奨就寝時間</div>
        <div className="recommended-time" id="recommended-bedtime">
          {bedtime} <span className="recommended-time-label">まで</span>
        </div>
        <div className="result-desc">
          <strong>{wakeUpTime}</strong> に起床する場合、寝つくまでの時間(約15分)を考慮し、<br />
          <strong>{bedtime}</strong> 頃には布団に入ることを推奨します。
        </div>

        {/* Dynamic warning / advice alert */}
        <div className={`sleep-alert ${status.level}`} id="sleep-status-alert">
          <StatusIcon size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{status.text}</span>
        </div>

        {/* 90-min Sleep Cycle progress visualization */}
        <div className="cycle-dots" aria-label={`睡眠サイクル: ${totalCycles}サイクル`}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div 
              key={i} 
              className={`cycle-dot ${i <= totalCycles ? 'active' : ''}`}
              title={`${i * 1.5}時間経過（第${i}サイクル）`}
            />
          ))}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
          睡眠サイクル: {totalCycles} サイクル ({totalCycles * 1.5}時間)
        </div>
      </div>
    </div>
  );
}
