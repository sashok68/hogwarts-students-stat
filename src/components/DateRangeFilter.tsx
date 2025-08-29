import React from 'react';
import type { DateRange } from '../types/Character';

interface DateRangeFilterProps {
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
}

const DateRangeFilter: React.FC<DateRangeFilterProps> = ({ dateRange, onDateRangeChange }) => {
  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDateRangeChange({
      ...dateRange,
      startDate: e.target.value
    });
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDateRangeChange({
      ...dateRange,
      endDate: e.target.value
    });
  };

  const resetDates = () => {
    onDateRangeChange({
      startDate: '',
      endDate: ''
    });
  };

  return (
    <div className="date-range-filter">
      <h3>Фильтр по дате рождения</h3>
      <div className="date-inputs">
        <div className="date-input-group">
          <label>С:</label>
          <input
            type="date"
            value={dateRange.startDate}
            onChange={handleStartDateChange}
            max={dateRange.endDate || undefined}
          />
        </div>
        <div className="date-input-group">
          <label>По:</label>
          <input
            type="date"
            value={dateRange.endDate}
            onChange={handleEndDateChange}
            min={dateRange.startDate || undefined}
          />
        </div>
        <button onClick={resetDates} className="reset-btn">
          Сбросить
        </button>
      </div>
    </div>
  );
};

export default DateRangeFilter;
