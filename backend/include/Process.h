#ifndef PROCESS_H
#define PROCESS_H

#include <string>

struct Process {
    int pid;
    int arrivalTime;
    int burstTime;
    int priority;
    int remainingTime;
    int completionTime;
    int turnaroundTime;
    int waitingTime;
    int responseTime;
    int startTime;
    bool started;

    Process() : pid(0), arrivalTime(0), burstTime(0), priority(0), 
                remainingTime(0), completionTime(0), turnaroundTime(0), 
                waitingTime(0), responseTime(-1), startTime(-1), started(false) {}

    Process(int p, int at, int bt, int pr = 0) 
        : pid(p), arrivalTime(at), burstTime(bt), priority(pr), 
          remainingTime(bt), completionTime(0), turnaroundTime(0), 
          waitingTime(0), responseTime(-1), startTime(-1), started(false) {}
};

struct GanttChartEntry {
    int pid;
    int startTime;
    int endTime;

    GanttChartEntry(int p, int st, int et) : pid(p), startTime(st), endTime(et) {}
};

#endif
