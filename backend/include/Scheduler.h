#ifndef SCHEDULER_H
#define SCHEDULER_H

#include "Process.h"
#include <vector>
#include <algorithm>
#include <queue>
#include <climits>

class Scheduler {
public:
    std::vector<Process> processes;
    std::vector<GanttChartEntry> ganttChart;
    double avgWaitingTime;
    double avgTurnaroundTime;
    double avgResponseTime;
    double cpuUtilization;
    double throughput;

    Scheduler() : avgWaitingTime(0), avgTurnaroundTime(0), 
                  avgResponseTime(0), cpuUtilization(0), throughput(0) {}

    void calculateMetrics() {
        int n = processes.size();
        if (n == 0) return;

        double totalWT = 0, totalTAT = 0, totalRT = 0;
        int maxCompletionTime = 0;
        int totalBurstTime = 0;

        for (const auto& p : processes) {
            totalWT += p.waitingTime;
            totalTAT += p.turnaroundTime;
            totalRT += p.responseTime;
            maxCompletionTime = std::max(maxCompletionTime, p.completionTime);
            totalBurstTime += p.burstTime;
        }

        avgWaitingTime = totalWT / n;
        avgTurnaroundTime = totalTAT / n;
        avgResponseTime = totalRT / n;
        cpuUtilization = maxCompletionTime > 0 ? (totalBurstTime * 100.0) / maxCompletionTime : 0;
        throughput = maxCompletionTime > 0 ? (n * 1.0) / maxCompletionTime : 0;
    }

    // First Come First Serve
    void fcfs() {
        std::sort(processes.begin(), processes.end(), 
                  [](const Process& a, const Process& b) {
                      return a.arrivalTime < b.arrivalTime;
                  });

        int currentTime = 0;
        for (auto& p : processes) {
            if (currentTime < p.arrivalTime) {
                currentTime = p.arrivalTime;
            }
            
            p.startTime = currentTime;
            p.responseTime = p.startTime - p.arrivalTime;
            p.completionTime = currentTime + p.burstTime;
            p.turnaroundTime = p.completionTime - p.arrivalTime;
            p.waitingTime = p.turnaroundTime - p.burstTime;

            ganttChart.push_back(GanttChartEntry(p.pid, currentTime, p.completionTime));
            currentTime = p.completionTime;
        }

        calculateMetrics();
    }

    // Shortest Job First (Non-preemptive)
    void sjf() {
        int n = processes.size();
        std::vector<bool> completed(n, false);
        int currentTime = 0;
        int completedCount = 0;

        while (completedCount < n) {
            int idx = -1;
            int minBurst = INT_MAX;

            for (int i = 0; i < n; i++) {
                if (!completed[i] && processes[i].arrivalTime <= currentTime) {
                    if (processes[i].burstTime < minBurst) {
                        minBurst = processes[i].burstTime;
                        idx = i;
                    }
                }
            }

            if (idx == -1) {
                currentTime++;
                continue;
            }

            Process& p = processes[idx];
            p.startTime = currentTime;
            p.responseTime = p.startTime - p.arrivalTime;
            p.completionTime = currentTime + p.burstTime;
            p.turnaroundTime = p.completionTime - p.arrivalTime;
            p.waitingTime = p.turnaroundTime - p.burstTime;

            ganttChart.push_back(GanttChartEntry(p.pid, currentTime, p.completionTime));
            currentTime = p.completionTime;
            completed[idx] = true;
            completedCount++;
        }

        calculateMetrics();
    }

    // Round Robin
    void roundRobin(int quantum) {
        std::queue<int> readyQueue;
        std::vector<bool> inQueue(processes.size(), false);
        int currentTime = 0;
        int completedCount = 0;
        int n = processes.size();

        std::sort(processes.begin(), processes.end(), 
                  [](const Process& a, const Process& b) {
                      return a.arrivalTime < b.arrivalTime;
                  });

        int idx = 0;
        while (idx < n && processes[idx].arrivalTime <= currentTime) {
            readyQueue.push(idx);
            inQueue[idx] = true;
            idx++;
        }

        while (completedCount < n) {
            if (readyQueue.empty()) {
                if (idx < n) {
                    currentTime = processes[idx].arrivalTime;
                    readyQueue.push(idx);
                    inQueue[idx] = true;
                    idx++;
                }
                continue;
            }

            int i = readyQueue.front();
            readyQueue.pop();
            Process& p = processes[i];

            if (!p.started) {
                p.startTime = currentTime;
                p.responseTime = currentTime - p.arrivalTime;
                p.started = true;
            }

            int execTime = std::min(quantum, p.remainingTime);
            ganttChart.push_back(GanttChartEntry(p.pid, currentTime, currentTime + execTime));
            
            currentTime += execTime;
            p.remainingTime -= execTime;

            while (idx < n && processes[idx].arrivalTime <= currentTime) {
                if (!inQueue[idx]) {
                    readyQueue.push(idx);
                    inQueue[idx] = true;
                }
                idx++;
            }

            if (p.remainingTime == 0) {
                p.completionTime = currentTime;
                p.turnaroundTime = p.completionTime - p.arrivalTime;
                p.waitingTime = p.turnaroundTime - p.burstTime;
                completedCount++;
            } else {
                readyQueue.push(i);
            }
        }

        calculateMetrics();
    }

    // Priority Scheduling (Non-preemptive)
    void priority() {
        int n = processes.size();
        std::vector<bool> completed(n, false);
        int currentTime = 0;
        int completedCount = 0;

        while (completedCount < n) {
            int idx = -1;
            int highestPriority = INT_MAX;

            for (int i = 0; i < n; i++) {
                if (!completed[i] && processes[i].arrivalTime <= currentTime) {
                    if (processes[i].priority < highestPriority) {
                        highestPriority = processes[i].priority;
                        idx = i;
                    }
                }
            }

            if (idx == -1) {
                currentTime++;
                continue;
            }

            Process& p = processes[idx];
            p.startTime = currentTime;
            p.responseTime = p.startTime - p.arrivalTime;
            p.completionTime = currentTime + p.burstTime;
            p.turnaroundTime = p.completionTime - p.arrivalTime;
            p.waitingTime = p.turnaroundTime - p.burstTime;

            ganttChart.push_back(GanttChartEntry(p.pid, currentTime, p.completionTime));
            currentTime = p.completionTime;
            completed[idx] = true;
            completedCount++;
        }

        calculateMetrics();
    }
};

#endif
