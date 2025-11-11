# CPU Scheduler Visualizer

A modern, interactive CPU scheduling algorithm visualizer built with **React** frontend and **C++** backend. This project helps visualize and understand different CPU scheduling algorithms used in operating systems.

## 🚀 Features

- **Multiple Scheduling Algorithms**:
  - First Come First Serve (FCFS)
  - Shortest Job First (SJF)
  - Round Robin (RR)
  - Priority Scheduling

- **Interactive Visualization**:
  - Dynamic Gantt Chart
  - Real-time process metrics
  - Detailed process table
  - Performance metrics dashboard

- **Modern UI**:
  - Beautiful gradient design
  - Responsive layout
  - Smooth animations
  - Intuitive controls

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **C++ Compiler** (g++ with C++17 support)
  - Windows: MinGW or MSVC
  - Linux/Mac: GCC or Clang

## 🛠️ Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd "c:/Users/ayush/OneDrive/Desktop/OS PROJECT [5TH SEM]"
   ```

2. **Install Node.js dependencies**:
   ```bash
   npm install
   ```

3. **Compile the C++ backend** (optional - for production use):
   ```bash
   npm run build-cpp
   ```
   Or manually:
   ```bash
   cd backend
   g++ -std=c++17 -o scheduler scheduler.cpp -I./include
   ```

## 🎮 Usage

### Running the Application

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

### Using the Visualizer

1. **Select an Algorithm**:
   - Choose from FCFS, SJF, RR, or Priority
   - For Round Robin, set the time quantum

2. **Add Processes**:
   - Enter Process ID, Arrival Time, Burst Time, and Priority
   - Click "Add Process" or use "Sample Data" for quick testing

3. **Run Scheduler**:
   - Click "Run Scheduler" to visualize the algorithm
   - View the Gantt Chart, metrics, and process details

### Using the C++ Backend (Production)

To use the actual C++ backend instead of the JavaScript simulation:

```bash
# Compile the C++ program
cd backend
g++ -std=c++17 -o scheduler scheduler.cpp -I./include

# Run with FCFS
./scheduler FCFS "1,0,5,2;2,1,3,1;3,2,8,3;4,3,6,2"

# Run with Round Robin (quantum = 2)
./scheduler RR 2 "1,0,5,2;2,1,3,1;3,2,8,3;4,3,6,2"

# Run with SJF
./scheduler SJF "1,0,5,2;2,1,3,1;3,2,8,3;4,3,6,2"

# Run with Priority
./scheduler PRIORITY "1,0,5,2;2,1,3,1;3,2,8,3;4,3,6,2"
```

**Process data format**: `pid,arrival,burst,priority;...`

## 📊 Algorithms Explained

### First Come First Serve (FCFS)
- Non-preemptive algorithm
- Processes are executed in order of arrival
- Simple but may cause convoy effect
- Good for batch systems

### Shortest Job First (SJF)
- Non-preemptive algorithm
- Selects process with shortest burst time
- Optimal average waiting time
- May cause starvation

### Round Robin (RR)
- Preemptive algorithm
- Each process gets a fixed time quantum
- Fair allocation of CPU time
- Good for time-sharing systems

### Priority Scheduling
- Non-preemptive algorithm
- Processes with higher priority execute first
- Can cause starvation of low-priority processes
- Used in real-time systems

## 📁 Project Structure

```
OS PROJECT [5TH SEM]/
├── backend/
│   ├── include/
│   │   ├── Process.h         # Process structure definition
│   │   └── Scheduler.h       # Scheduling algorithms
│   └── scheduler.cpp          # Main C++ program
├── src/
│   ├── components/
│   │   ├── AlgorithmSelector.jsx
│   │   ├── ProcessInput.jsx
│   │   ├── GanttChart.jsx
│   │   ├── MetricsDisplay.jsx
│   │   └── ProcessTable.jsx
│   ├── App.jsx               # Main React component
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Technologies Used

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **TailwindCSS** - Styling
- **Lucide React** - Icons

### Backend
- **C++17** - Core scheduling algorithms
- **STL** - Data structures (vector, queue, algorithm)

## 📈 Performance Metrics

The visualizer calculates and displays:

- **Average Waiting Time**: Time process waits in ready queue
- **Average Turnaround Time**: Total time from arrival to completion
- **Average Response Time**: Time from arrival to first execution
- **CPU Utilization**: Percentage of time CPU is busy
- **Throughput**: Number of processes completed per unit time

## 🔧 Build for Production

```bash
# Build the React app
npm run build

# Preview the production build
npm run preview

# Compile C++ backend
npm run build-cpp
```

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as an Operating Systems course project.

## 🙏 Acknowledgments

- Operating Systems concepts from various textbooks
- React and Vite documentation
- TailwindCSS for the beautiful UI framework

---

**Note**: The current implementation uses JavaScript simulation of the C++ algorithms for ease of use. To integrate the actual C++ backend, you'll need to set up proper inter-process communication or a REST API layer.
"# OS-PROJECT" 
