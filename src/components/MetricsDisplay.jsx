import React from 'react';
import { Activity, Clock, Zap, Cpu, TrendingUp } from 'lucide-react';

function MetricsDisplay({ metrics, algorithm }) {
  const metricCards = [
    {
      title: 'Avg Waiting Time',
      value: `${metrics.avgWaitingTime} ms`,
      icon: Clock,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Avg Turnaround Time',
      value: `${metrics.avgTurnaroundTime} ms`,
      icon: Activity,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Avg Response Time',
      value: `${metrics.avgResponseTime} ms`,
      icon: Zap,
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      title: 'CPU Utilization',
      value: `${metrics.cpuUtilization}%`,
      icon: Cpu,
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Throughput',
      value: `${metrics.throughput} proc/ms`,
      icon: TrendingUp,
      color: 'from-pink-500 to-pink-600',
    },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl">
      <h2 className="text-2xl font-bold text-white mb-4">
        Performance Metrics - {algorithm}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metricCards.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className={`bg-gradient-to-br ${metric.color} rounded-lg p-4 shadow-lg transform hover:scale-105 transition-transform`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="w-8 h-8 text-white/90" />
              </div>
              <div className="text-white/90 text-sm font-medium mb-1">
                {metric.title}
              </div>
              <div className="text-white text-2xl font-bold">
                {metric.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Algorithm Info */}
      <div className="mt-6 bg-white/5 rounded-lg p-4">
        <h3 className="text-white font-semibold mb-2">Algorithm Information</h3>
        <div className="text-white/80 text-sm space-y-1">
          {algorithm === 'FCFS' && (
            <>
              <p>• Non-preemptive scheduling algorithm</p>
              <p>• Processes are executed in order of arrival</p>
              <p>• Simple but may cause convoy effect</p>
            </>
          )}
          {algorithm === 'SJF' && (
            <>
              <p>• Non-preemptive scheduling algorithm</p>
              <p>• Selects process with shortest burst time</p>
              <p>• Optimal average waiting time</p>
            </>
          )}
          {algorithm === 'RR' && (
            <>
              <p>• Preemptive scheduling algorithm</p>
              <p>• Each process gets a fixed time quantum</p>
              <p>• Fair allocation, good for time-sharing systems</p>
            </>
          )}
          {algorithm === 'PRIORITY' && (
            <>
              <p>• Non-preemptive scheduling algorithm</p>
              <p>• Processes with higher priority execute first</p>
              <p>• May cause starvation of low-priority processes</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default MetricsDisplay;
