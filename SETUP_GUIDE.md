# Setup Guide - CPU Scheduler Visualizer

This guide will help you set up and run the CPU Scheduler Visualizer on your machine.

## Step-by-Step Setup

### 1. Install Node.js

If you don't have Node.js installed:

**Windows:**
1. Download Node.js from https://nodejs.org/
2. Run the installer (choose LTS version)
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

**Linux/Mac:**
```bash
# Using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install --lts
```

### 2. Install C++ Compiler

**Windows:**
1. Install MinGW-w64:
   - Download from https://sourceforge.net/projects/mingw-w64/
   - Or install via Chocolatey: `choco install mingw`
2. Add to PATH: `C:\mingw64\bin`
3. Verify: `g++ --version`

**Linux:**
```bash
sudo apt-get update
sudo apt-get install g++ build-essential
```

**Mac:**
```bash
xcode-select --install
```

### 3. Project Setup

1. **Navigate to project directory**:
   ```bash
   cd "c:/Users/ayush/OneDrive/Desktop/OS PROJECT [5TH SEM]"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```
   
   This will install:
   - React and React DOM
   - Vite (build tool)
   - TailwindCSS (styling)
   - Lucide React (icons)

3. **Verify installation**:
   ```bash
   npm list --depth=0
   ```

### 4. Running the Application

**Development Mode (Recommended for testing):**
```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

**Production Build:**
```bash
npm run build
npm run preview
```

### 5. Compiling C++ Backend (Optional)

The app currently uses JavaScript simulation, but you can compile the C++ backend:

**Windows:**
```bash
cd backend
g++ -std=c++17 -o scheduler.exe scheduler.cpp -I./include
```

**Linux/Mac:**
```bash
cd backend
g++ -std=c++17 -o scheduler scheduler.cpp -I./include
chmod +x scheduler
```

**Test the C++ program:**
```bash
# Windows
.\scheduler.exe FCFS "1,0,5,2;2,1,3,1;3,2,8,3"

# Linux/Mac
./scheduler FCFS "1,0,5,2;2,1,3,1;3,2,8,3"
```

## Troubleshooting

### Issue: `npm install` fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and try again
rm -rf node_modules
npm install
```

### Issue: Port 3000 already in use

**Solution:**
```bash
# Kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -ti:3000 | xargs kill -9
```

Or change the port in `vite.config.js`:
```javascript
server: {
  port: 3001  // Change to any available port
}
```

### Issue: C++ compilation errors

**Solution:**
- Ensure g++ supports C++17: `g++ --version` (should be 7.0+)
- Check include paths are correct
- On Windows, use forward slashes in paths

### Issue: TailwindCSS not working

**Solution:**
```bash
# Reinstall TailwindCSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## Quick Start Commands

```bash
# Install everything
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Compile C++ backend
npm run build-cpp

# Preview production build
npm run preview
```

## System Requirements

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **RAM**: 2GB minimum
- **Disk Space**: 500MB for dependencies
- **Browser**: Chrome, Firefox, Safari, or Edge (latest versions)

## Next Steps

1. Open http://localhost:3000
2. Click "Sample Data" to load example processes
3. Select an algorithm (try FCFS first)
4. Click "Run Scheduler"
5. Explore the Gantt Chart and metrics!

## Getting Help

If you encounter issues:
1. Check the console for error messages (F12 in browser)
2. Verify all dependencies are installed
3. Ensure ports are not blocked by firewall
4. Try running with administrator/sudo privileges

## Development Tips

- Use `npm run dev` for hot-reload during development
- Check browser console (F12) for React errors
- Use React DevTools extension for debugging
- TailwindCSS IntelliSense extension helps with styling

---

Happy Scheduling! 🚀
