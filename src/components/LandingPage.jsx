import React from 'react';
import { Cpu, Zap, BarChart3, Palette, ArrowRight, Github, Code2, Clock, Users } from 'lucide-react';

function LandingPage({ onGetStarted }) {
  const features = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Multiple Algorithms",
      description: "Visualize FCFS, SJF, Round Robin, and Priority scheduling algorithms"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Interactive Canvas",
      description: "Click to add processes visually with an intuitive drag-and-drop interface"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Real-time Metrics",
      description: "View waiting time, turnaround time, CPU utilization, and more"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Instant Visualization",
      description: "See Gantt charts and process execution in real-time"
    }
  ];

  const algorithms = [
    {
      name: "FCFS",
      fullName: "First Come First Serve",
      description: "Non-preemptive algorithm that executes processes in order of arrival",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "SJF",
      fullName: "Shortest Job First",
      description: "Selects the process with the shortest burst time for execution",
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "RR",
      fullName: "Round Robin",
      description: "Preemptive algorithm with fixed time quantum for fair CPU allocation",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Priority",
      fullName: "Priority Scheduling",
      description: "Executes processes based on priority levels (lower number = higher priority)",
      color: "from-orange-500 to-red-500"
    }
  ];

  const stats = [
    { icon: <Code2 className="w-6 h-6" />, value: "4", label: "Algorithms" },
    { icon: <Clock className="w-6 h-6" />, value: "Real-time", label: "Visualization" },
    { icon: <Users className="w-6 h-6" />, value: "Interactive", label: "Learning" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Cpu className="w-16 h-16 text-white animate-pulse" />
            </div>
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              CPU Scheduler
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Visualizer
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
              Master operating system concepts with interactive visualizations of CPU scheduling algorithms
            </p>
            <button
              onClick={onGetStarted}
              className="group bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center gap-4">
                  <div className="text-blue-400">{stat.icon}</div>
                  <div>
                    <div className="text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-white/70">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          Powerful Features
        </h2>
        <p className="text-white/70 text-center mb-12 text-lg">
          Everything you need to understand CPU scheduling
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:border-purple-400/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
            >
              <div className="text-purple-400 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-white/70 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Algorithms Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          Supported Algorithms
        </h2>
        <p className="text-white/70 text-center mb-12 text-lg">
          Explore and compare different scheduling strategies
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {algorithms.map((algo, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105"
            >
              <div className={`inline-block bg-gradient-to-r ${algo.color} text-white px-4 py-2 rounded-full font-bold text-lg mb-4`}>
                {algo.name}
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{algo.fullName}</h3>
              <p className="text-white/70">{algo.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          How It Works
        </h2>
        <p className="text-white/70 text-center mb-12 text-lg">
          Three simple steps to visualize scheduling algorithms
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              1
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Add Processes</h3>
            <p className="text-white/70">
              Click on the interactive canvas or use the form to add processes with arrival time, burst time, and priority
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              2
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Select Algorithm</h3>
            <p className="text-white/70">
              Choose from FCFS, SJF, Round Robin, or Priority scheduling. Configure time quantum for RR
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-gradient-to-r from-pink-500 to-red-500 w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              3
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Visualize Results</h3>
            <p className="text-white/70">
              View Gantt charts, performance metrics, and detailed process execution timelines
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Start visualizing CPU scheduling algorithms now!
            </p>
            <button
              onClick={onGetStarted}
              className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 inline-flex items-center gap-3"
            >
              Launch Visualizer
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32"></div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 border-t border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white/70">
            <Cpu className="w-5 h-5" />
            <span>CPU Scheduler Visualizer</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <Github className="w-5 h-5" />
            <span>Built with React + C++ | OS Project</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
