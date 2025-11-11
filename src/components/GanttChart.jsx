import React from 'react';
import { BarChart3 } from 'lucide-react';

function GanttChart({ ganttChart }) {
  if (!ganttChart || ganttChart.length === 0) {
    return null;
  }

  const maxTime = Math.max(...ganttChart.map(entry => entry.endTime));
  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-teal-500',
  ];

  const getColor = (pid) => {
    return colors[(pid - 1) % colors.length];
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-6 h-6 text-white" />
        <h2 className="text-2xl font-bold text-white">Gantt Chart</h2>
      </div>

      <div className="bg-white/5 rounded-lg p-4 overflow-x-auto">
        {/* Chart */}
        <div className="flex items-center min-w-max mb-4">
          {ganttChart.map((entry, index) => {
            const width = ((entry.endTime - entry.startTime) / maxTime) * 100;
            return (
              <div
                key={index}
                className={`${getColor(entry.pid)} h-16 flex items-center justify-center text-white font-bold border-2 border-white/30 relative group`}
                style={{ width: `${Math.max(width, 5)}%` }}
              >
                <span className="text-sm">P{entry.pid}</span>
                <div className="absolute -bottom-8 left-0 text-white/70 text-xs">
                  {entry.startTime}
                </div>
                {index === ganttChart.length - 1 && (
                  <div className="absolute -bottom-8 right-0 text-white/70 text-xs">
                    {entry.endTime}
                  </div>
                )}
                
                {/* Tooltip */}
                <div className="absolute bottom-full mb-2 hidden group-hover:block bg-black/80 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                  P{entry.pid}: {entry.startTime} → {entry.endTime}
                </div>
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="flex items-center min-w-max mt-8 border-t border-white/20 pt-2">
          {ganttChart.map((entry, index) => {
            const width = ((entry.endTime - entry.startTime) / maxTime) * 100;
            return (
              <div
                key={index}
                className="text-center text-white/50 text-xs"
                style={{ width: `${Math.max(width, 5)}%` }}
              >
                {entry.endTime - entry.startTime}ms
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-3">
        {Array.from(new Set(ganttChart.map(e => e.pid))).map(pid => (
          <div key={pid} className="flex items-center gap-2">
            <div className={`w-4 h-4 ${getColor(pid)} rounded`}></div>
            <span className="text-white/90 text-sm">Process {pid}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GanttChart;
