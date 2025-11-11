#include <iostream>
#include <vector>
#include <string>
#include <sstream>
#include "include/Scheduler.h"

using namespace std;

void printJSON(Scheduler& scheduler) {
    cout << "{" << endl;
    cout << "  \"processes\": [" << endl;
    
    for (size_t i = 0; i < scheduler.processes.size(); i++) {
        const Process& p = scheduler.processes[i];
        cout << "    {" << endl;
        cout << "      \"pid\": " << p.pid << "," << endl;
        cout << "      \"arrivalTime\": " << p.arrivalTime << "," << endl;
        cout << "      \"burstTime\": " << p.burstTime << "," << endl;
        cout << "      \"priority\": " << p.priority << "," << endl;
        cout << "      \"completionTime\": " << p.completionTime << "," << endl;
        cout << "      \"turnaroundTime\": " << p.turnaroundTime << "," << endl;
        cout << "      \"waitingTime\": " << p.waitingTime << "," << endl;
        cout << "      \"responseTime\": " << p.responseTime << endl;
        cout << "    }" << (i < scheduler.processes.size() - 1 ? "," : "") << endl;
    }
    
    cout << "  ]," << endl;
    cout << "  \"ganttChart\": [" << endl;
    
    for (size_t i = 0; i < scheduler.ganttChart.size(); i++) {
        const GanttChartEntry& entry = scheduler.ganttChart[i];
        cout << "    {" << endl;
        cout << "      \"pid\": " << entry.pid << "," << endl;
        cout << "      \"startTime\": " << entry.startTime << "," << endl;
        cout << "      \"endTime\": " << entry.endTime << endl;
        cout << "    }" << (i < scheduler.ganttChart.size() - 1 ? "," : "") << endl;
    }
    
    cout << "  ]," << endl;
    cout << "  \"metrics\": {" << endl;
    cout << "    \"avgWaitingTime\": " << scheduler.avgWaitingTime << "," << endl;
    cout << "    \"avgTurnaroundTime\": " << scheduler.avgTurnaroundTime << "," << endl;
    cout << "    \"avgResponseTime\": " << scheduler.avgResponseTime << "," << endl;
    cout << "    \"cpuUtilization\": " << scheduler.cpuUtilization << "," << endl;
    cout << "    \"throughput\": " << scheduler.throughput << endl;
    cout << "  }" << endl;
    cout << "}" << endl;
}

int main(int argc, char* argv[]) {
    if (argc < 3) {
        cerr << "Usage: scheduler <algorithm> <quantum(for RR)> <process_data>" << endl;
        cerr << "Algorithm: FCFS, SJF, RR, PRIORITY" << endl;
        cerr << "Process data format: pid,arrival,burst,priority;..." << endl;
        return 1;
    }

    string algorithm = argv[1];
    int quantum = 0;
    int processDataIndex = 2;

    if (algorithm == "RR") {
        if (argc < 4) {
            cerr << "Round Robin requires quantum value" << endl;
            return 1;
        }
        quantum = stoi(argv[2]);
        processDataIndex = 3;
    }

    if (argc <= processDataIndex) {
        cerr << "No process data provided" << endl;
        return 1;
    }

    string processData = argv[processDataIndex];
    Scheduler scheduler;

    // Parse process data
    stringstream ss(processData);
    string processStr;
    
    while (getline(ss, processStr, ';')) {
        if (processStr.empty()) continue;
        
        stringstream pss(processStr);
        string token;
        vector<int> values;
        
        while (getline(pss, token, ',')) {
            values.push_back(stoi(token));
        }
        
        if (values.size() >= 3) {
            int pid = values[0];
            int arrival = values[1];
            int burst = values[2];
            int priority = values.size() > 3 ? values[3] : 0;
            
            scheduler.processes.push_back(Process(pid, arrival, burst, priority));
        }
    }

    // Run the selected algorithm
    if (algorithm == "FCFS") {
        scheduler.fcfs();
    } else if (algorithm == "SJF") {
        scheduler.sjf();
    } else if (algorithm == "RR") {
        scheduler.roundRobin(quantum);
    } else if (algorithm == "PRIORITY") {
        scheduler.priority();
    } else {
        cerr << "Unknown algorithm: " << algorithm << endl;
        return 1;
    }

    printJSON(scheduler);
    return 0;
}
