import React, { useState } from 'react';
import { BookOpen, Briefcase, Calendar, AlertTriangle, Plus, Trash2, Clock } from 'lucide-react';
import './ScheduleForm.css';

const SCHEDULE_TYPES = [
  { id: 'class', label: '授業', icon: BookOpen, className: 'class-type' },
  { id: 'work', label: 'バイト', icon: Briefcase, className: 'work-type' },
  { id: 'early', label: '朝早い予定', icon: AlertTriangle, className: 'early-type' },
  { id: 'other', label: 'その他', icon: Calendar, className: 'other-type' }
];

export default function ScheduleForm({ schedules, onAddSchedule, onDeleteSchedule }) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('class');
  const [time, setTime] = useState('09:00');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddSchedule({
      id: Date.now().toString(),
      title: title.trim(),
      type,
      time
    });

    setTitle('');
  };

  return (
    <div className="glass-card">
      <h2 className="schedule-section-title">
        <Calendar size={22} />
        翌日の予定を設定
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label className="input-label">予定の種類</label>
          <div className="type-selector">
            {SCHEDULE_TYPES.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setType(t.id)}
                  className={`type-btn ${t.className} ${type === t.id ? 'active' : ''}`}
                >
                  <Icon />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="schedule-input-row">
          <div className="input-group">
            <label htmlFor="schedule-title" className="input-label">予定の名称</label>
            <input
              id="schedule-title"
              type="text"
              placeholder="例: Web3の講義、居酒屋バイト"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="schedule-time" className="input-label">
              <Clock size={14} />
              開始時刻
            </label>
            <input
              id="schedule-time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="input-field"
              required
            />
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          <Plus size={18} />
          予定を追加する
        </button>
      </form>

      <div className="schedule-list">
        {schedules.length === 0 ? (
          <div className="empty-schedule">
            翌日の予定はありません。空き時間を有効に活用できます。
          </div>
        ) : (
          schedules.map((schedule) => {
            const currentType = SCHEDULE_TYPES.find(t => t.id === schedule.type) || SCHEDULE_TYPES[3];
            const TypeIcon = currentType.icon;
            
            return (
              <div key={schedule.id} className="schedule-item" id={`schedule-item-${schedule.id}`}>
                <div className="schedule-item-info">
                  <div className={`schedule-icon-wrapper ${currentType.className}`}>
                    <TypeIcon size={18} />
                  </div>
                  <div className="schedule-details">
                    <span className="schedule-title">{schedule.title}</span>
                    <span className="schedule-time">{schedule.time} 開始 ({currentType.label})</span>
                  </div>
                </div>
                <button
                  onClick={() => onDeleteSchedule(schedule.id)}
                  className="delete-schedule-btn"
                  title="予定を削除"
                  aria-label="予定を削除"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
