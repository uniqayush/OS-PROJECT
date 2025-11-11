# Arrival Time Zero Fix

## Problem
Users couldn't set arrival time to 0 in the Interactive Canvas. When trying to edit a process and set arrival time to 0, it would default back to 1.

## Root Cause
In the `InteractiveCanvas.jsx` component, the `updateProcess` function had this logic:

```javascript
updated[index][field] = parseInt(value) || 1;
```

This uses the logical OR operator `||`, which treats `0` as a falsy value. So when arrival time was set to 0, it would default to 1.

## Solution
Updated the `updateProcess` function to handle different fields appropriately:

### Before:
```javascript
const updateProcess = (index, field, value) => {
  const updated = [...processes];
  updated[index][field] = parseInt(value) || 1;  // ❌ 0 becomes 1
  setProcesses(updated);
};
```

### After:
```javascript
const updateProcess = (index, field, value) => {
  const updated = [...processes];
  const parsedValue = parseInt(value);
  
  // Allow 0 for arrivalTime, but default to 1 for burstTime and priority
  if (field === 'arrivalTime') {
    updated[index][field] = isNaN(parsedValue) ? 0 : Math.max(0, parsedValue);
  } else {
    updated[index][field] = isNaN(parsedValue) || parsedValue <= 0 ? 1 : parsedValue;
  }
  
  setProcesses(updated);
};
```

## Logic Breakdown

### For Arrival Time:
- ✅ Allows 0 (processes can arrive at time 0)
- ✅ Allows any positive number
- ✅ Defaults to 0 if invalid input
- ✅ Prevents negative values with `Math.max(0, parsedValue)`

### For Burst Time and Priority:
- ❌ Does NOT allow 0 (must be at least 1)
- ✅ Allows any positive number
- ✅ Defaults to 1 if invalid or ≤ 0

## Why This Matters

In CPU scheduling:
- **Arrival Time = 0** is valid and common (process arrives at system start)
- **Burst Time = 0** is invalid (process must execute for at least some time)
- **Priority = 0** could be valid, but we use 1 as minimum for simplicity

## Test Cases

### Arrival Time:
- Input: `0` → Result: `0` ✅
- Input: `5` → Result: `5` ✅
- Input: `-3` → Result: `0` ✅ (clamped to 0)
- Input: `""` → Result: `0` ✅ (default)

### Burst Time:
- Input: `0` → Result: `1` ✅ (minimum)
- Input: `5` → Result: `5` ✅
- Input: `-3` → Result: `1` ✅ (minimum)
- Input: `""` → Result: `1` ✅ (default)

### Priority:
- Input: `0` → Result: `1` ✅ (minimum)
- Input: `5` → Result: `5` ✅
- Input: `-3` → Result: `1` ✅ (minimum)
- Input: `""` → Result: `1` ✅ (default)

## Related Components

### ProcessInput.jsx
Already handles arrival time correctly:
```javascript
onChange={(e) => setArrivalTime(parseInt(e.target.value) || 0)}
```
This works because it explicitly defaults to 0, not 1.

### InteractiveCanvas.jsx
Now fixed to match ProcessInput behavior.

## User Experience

### Before:
1. User clicks on canvas at x=20 (arrival time 0)
2. Process created with AT=0 ✅
3. User clicks process to edit
4. User tries to change AT to 0
5. AT changes to 1 ❌ (bug)

### After:
1. User clicks on canvas at x=20 (arrival time 0)
2. Process created with AT=0 ✅
3. User clicks process to edit
4. User changes AT to 0
5. AT stays at 0 ✅ (fixed)

---

**You can now set arrival time to 0 in the Interactive Canvas!** 🎉
