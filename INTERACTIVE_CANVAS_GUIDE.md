# Interactive Canvas Feature Guide

## Overview
The CPU Scheduler Visualizer now includes an **Interactive Canvas Mode** where you can visually add processes by clicking on the screen!

## Features

### 🎨 Interactive Canvas Mode
- **Click to Add**: Click anywhere on the canvas to add a new process
- **Visual Timeline**: Horizontal position determines the arrival time
- **Drag & Drop Feel**: Processes appear where you click
- **Color-Coded**: Each process gets a unique gradient color
- **Real-time Editing**: Click on any process to edit its properties

### 📝 How to Use

1. **Toggle Input Mode**
   - Use the toggle buttons at the top to switch between:
     - **Interactive Canvas** - Visual, click-based input
     - **Form Input** - Traditional form-based input

2. **Adding Processes (Canvas Mode)**
   - Click anywhere on the canvas
   - The horizontal position determines the **arrival time**
   - Each click creates a new process with default values:
     - Burst Time: 3
     - Priority: 1

3. **Editing Processes**
   - Click on any process block to select it
   - An editor panel appears below the canvas
   - Modify:
     - Arrival Time
     - Burst Time
     - Priority
   - Delete processes using the trash icon

4. **Running the Scheduler**
   - Click the **Run** button in the canvas controls
   - Or use the main "Run Scheduler" button
   - Results appear below with Gantt chart and metrics

### 🎯 Canvas Controls

- **Add Mode Toggle**: Enable/disable click-to-add functionality
- **Clear Button**: Remove all processes at once
- **Run Button**: Execute the selected scheduling algorithm
- **Info Icon**: Toggle help information

### 📊 Visual Elements

- **Timeline**: Shows time units (0, 5, 10, 15, etc.)
- **Grid Lines**: Vertical guides for alignment
- **Process Blocks**: Color-coded boxes showing:
  - Process ID (P1, P2, etc.)
  - Arrival Time (AT)
  - Burst Time (BT)
- **Selection Highlight**: Yellow ring around selected process

### 💡 Tips

- Position processes horizontally based on when they should arrive
- Use the grid lines as guides for precise timing
- Click on processes to fine-tune their properties
- Switch to Form Input mode for precise numerical entry
- The canvas provides a more intuitive, visual way to understand process scheduling

## Technical Details

### New Component
- **File**: `src/components/InteractiveCanvas.jsx`
- **Props**:
  - `processes`: Array of process objects
  - `setProcesses`: State setter function
  - `onRunScheduler`: Callback to run the scheduler

### Integration
- Added to `App.jsx` with mode toggle
- Shares the same process state with Form Input mode
- Seamlessly switch between input modes without losing data

## Benefits

1. **Visual Learning**: Better understand how arrival times affect scheduling
2. **Intuitive Interface**: More engaging than traditional forms
3. **Quick Prototyping**: Rapidly test different process configurations
4. **Interactive Experience**: Makes learning CPU scheduling more fun!

---

**Enjoy the new interactive way to visualize CPU scheduling algorithms!** 🚀
