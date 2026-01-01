interface MonthSelectorProps {
  year: number;
  month: number;
  onYearChange: (year: number) => void;
  onMonthChange: (month: number) => void;
}

export default function MonthSelector({
  year,
  month,
  onYearChange,
  onMonthChange,
}: MonthSelectorProps) {
  const handlePrevMonth = () => {
    if (month === 1) {
      onMonthChange(12);
      onYearChange(year - 1);
    } else {
      onMonthChange(month - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 12) {
      onMonthChange(1);
      onYearChange(year + 1);
    } else {
      onMonthChange(month + 1);
    }
  };

  return (
    <div className="flex items-center justify-between">
      <button
        onClick={handlePrevMonth}
        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
      >
        ←
      </button>
      <div className="text-xl font-semibold text-gray-900">
        {year}年 {month}月
      </div>
      <button
        onClick={handleNextMonth}
        className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded transition-colors"
      >
        →
      </button>
    </div>
  );
}
