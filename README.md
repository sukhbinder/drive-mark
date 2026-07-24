# Drive Mark
 
A tap-to-mark driving test assessment tool for UK driving instructors. Track faults, serious faults, and dangerous faults across all DVSA test categories — works fully offline on any device.

Visit [this link](https://sukhbinder.github.io/drive-mark/) and bookmark it.

 
## Quick Start
 
| Platform | How |
|----------|-----|
| **Mobile / Tablet** | Open `index.html` in a browser. On supported browsers (Chrome on Android, Safari on iOS), tap the install button in the top-right to add it to your home screen as a native-looking app. |
| **Desktop** | Open `index.html` in any modern browser. |
 
No server, no account, no internet required after first load.
 
---
 
## How It Works
 
### The DVSA Driving Test Marking System
 
The UK practical driving test is scored using a three-tier fault system:
 
| Fault Type | Description | Consequence |
|------------|-------------|-------------|
| **Driving Fault (MINOR)** | A mistake that doesn't create significant danger. Examples: poor steering control, not checking mirrors enough, stalling the car. | Up to **15** allowed. |
| **Serious Fault (S)** | A mistake that could cause danger. Examples: failing to give way at a junction, poor observation at a pelican crossing. | **Fails the test** if 1 or more. |
| **Dangerous Fault (D)** | A mistake that actually creates danger. Examples: stopping the car because another road user had to take action, misjudging another driver's speed. | **Fails the test** if 1 or more. |
 
**Pass:** 0 Serious/Dangerous faults and ≤ 15 Driving faults.
**Fail:** 1+ Serious or Dangerous fault, OR 16+ Driving faults.
 
> **Note:** The app only counts faults — it does not automatically declare pass/fail. The final decision always rests with the examiner. Use these totals as a quick reference during the test.
 
---
 
## Step-by-Step: Using the App
 
### 1. Start a New Test
 
Tap **New** at the bottom of the screen. Confirm the prompt. The form resets with today's date and blank fields.
 
### 2. Enter Candidate Details
 
- **Name:** Type the candidate's name. Auto-saves as you type.
- **Date:** Tap the date field to pick the test date and time. Auto-saves as you type.
 
### 3. Quick Marks (Top Section)
 
These are pre-test and manoeuvre checkpoints. Tap each button to increment its count:
 
| Abbreviation | Full Name | What to Mark |
|--------------|-----------|--------------|
| **Eyesight test** | Eyesight test | Fail if candidate cannot read a number plate at the required distance (approx. 20m / 66ft). |
| **AS** | Alertness Check | Fail if the candidate does not perform a proper alertness check before starting the vehicle (mirror, shoulder check, checking for hazards). |
| **NS** (×2) | Nod and Signal | Used twice during the test: (1) before pulling away, (2) before turning. Mark each instance separately (NS1 = first instance, NS2 = second instance). Fail if the candidate fails to nod and signal at a junction. |
| **HS / DS** | Hill Start / Downward Slope Start | Mark faults when starting on a hill or downward slope. Fail if the car rolls more than 1 metre or causes danger. |
| **Reverse / Right** | Reverse Right | Faults during a right-side reverse manoeuvre (e.g., poor control, incorrect mirror use). |
| **Reverse park road** | Reverse Park (Road) | Faults when reversing along a road (e.g., poor alignment, excessive corrections). |
| **Reverse park car park** | Reverse Park (Car Park) | Faults when reversing into a bay in a car park. |
| **Forward park** | Forward Park | Faults when pulling forward into a bay. |
| **Show me / Tell me** | Show Me / Tell Me Questions | Mark faults for the vehicle safety questions. "Tell me" = verbal answer, "Show me" = practical demonstration while driving. Fail if the answer is wrong or unsafe. |
| **Controlled stop** | Controlled Stop | Faults during a controlled stop manoeuvre (e.g., stalling, rolling, poor clutch control). |
| **ETA** | Emergency Turn Avoidance | Faults during the emergency avoidance manoeuvre (swerving to avoid an obstacle). |
| **Physical** | ETA – Physical | Specific faults during the physical swerving action (steering, braking, control). |
| **Verbal** | ETA – Verbal | Specific faults during the verbal explanation of the ETA manoeuvre (knowledge of when and how to use it). |
| **ECO** | Eco-Driving | Faults related to eco-driving techniques (smooth acceleration, anticipating traffic, gear selection for fuel efficiency). |
| **Control** | ECO – Control | Specific eco-driving control faults (e.g., harsh braking, poor gear selection). |
| **Planning** | ECO – Planning | Specific eco-driving planning faults (e.g., not anticipating junctions, braking too late). |
 
### 4. Assessment Sections (Main Body)
 
Below the quick marks are **12 assessment sections**. Each section contains specific skills the examiner evaluates. Tap the buttons to add faults:
 
| Section | Skills Assessed |
|---------|-----------------|
| **Manoeuvres** | Control, Observation |
| **Show me / Tell me** | Show me / Tell me |
| **Controlled stop** | Controlled stop |
| **Control** | Accelerator, Clutch, Gears, Footbrake, Parking brake, Steering, Precautions, Ancillary controls |
| **Move off** | Safety, Control |
| **Use of mirrors** | Signalling, Change direction, Change speed |
| **Signals** | Necessary, Correctly, Timed |
| **Junctions** | Approach speed, Observation, Turning right, Turning left, Cutting corners |
| **Judgement** | Overtaking, Meeting, Crossing |
| **Positioning** | Normal driving, Lane discipline, Pedestrian crossings, Position / normal stop, Awareness planning, Clearance, Following distance, Use of speed |
| **Progress** | Appropriate speed, Undue hesitation |
| **Response to signs / signals** | Traffic signs, Road markings, Traffic lights, Traffic controllers, Other road users |
 
Each skill has three buttons:
 
| Button | Meaning |
|--------|---------|
| **Fault count (left)** | Adds a **driving fault** (minor). Tap repeatedly to count multiple faults. |
| **S** | Adds a **serious fault**. Tap to toggle. |
| **D** | Adds a **dangerous fault**. Tap to toggle. |
 
### 5. Result Selection
 
At the top of the test view, three result buttons let you mark the overall outcome:
 
| Button | When to Use |
|--------|-------------|
| **Pass** | Candidate passed the test. |
| **Fail** | Candidate failed the test (1+ serious/dangerous fault, or 16+ driving faults). |
| **None** | No result yet (default). |
 
Only one can be active at a time. Tap to switch.
 
### 6. Totals Panel
 
The summary panel at the top shows live running totals:
 
| Column | What It Shows |
|--------|---------------|
| **Driving** | Total driving (minor) faults across all sections |
| **Serious** | Total serious faults |
| **Dangerous** | Total dangerous faults |
 
These update in real time as you tap buttons.
 
### 7. Undo
 
Tap **Undo** to revert the last action. You can undo multiple steps (up to 50). The button is disabled when there's nothing to undo.
 
### 8. Save a Test
 
Tap **Save test** to store the current test in local storage. The test persists across browser sessions and device restarts. You can save and re-save the same test (it updates in place).
 
### 9. View Saved Tests
 
Switch to the **Saved** tab to see all previously saved tests. Each card shows:
 
- Candidate name
- Test date
- Result (PASS / FAIL / NONE)
- Fault totals (driving / serious / dangerous)
 
Actions available per card:
 
| Button | What It Does |
|--------|--------------|
| **Open** | Loads the saved test into the current session for review or editing. |
| **Delete** | Removes the test from storage (with confirmation). |
 
Tap **Clear** to delete all saved tests at once (with confirmation).
 
---
 
## Keyboard & Touch
 
- All buttons are touch-optimised (minimum 44×44px tap targets).
- No keyboard shortcuts — designed for tap use on phones and tablets.
- The app works in landscape mode but is optimised for portrait.
 
---
 
## Offline & Installation
 
### Progressive Web App (PWA)
 
Drive Mark is a PWA. Once loaded, it:
 
- **Works offline** — all assets are cached via a service worker.
- **Can be installed** — on Chrome (Android) and Safari (iOS 16.4+), you'll see an install prompt or can add it from the browser menu.
- **Looks native** — when installed, it opens in its own window with no browser chrome.
 
### To Install
 
| Platform | Steps |
|----------|-------|
| **Android (Chrome)** | Tap the install icon (+) in the top-right, or use the browser menu → "Add to Home screen". |
| **iOS (Safari 16.4+)** | Tap the Share button → "Add to Home Screen". |
| **Desktop (Chrome/Edge)** | Tap the install icon (+) in the top-right, or use the browser menu → "Install Drive Mark". |
 
---
 
## Data & Privacy
 
- **All data is stored locally** on your device using `localStorage`.
- **Nothing is uploaded** to any server.
- **No analytics, tracking, or cookies.**
- If you clear your browser data, saved tests will be lost. Consider exporting important results externally.
- Drafts are auto-saved as you work — if the browser crashes or the tab closes, your work will be restored on next open.
 
---
 
## Troubleshooting
 
| Problem | Solution |
|---------|----------|
| App doesn't work offline | Clear the service worker cache: open DevTools → Application → Service Workers → Unregister, then reload. |
| Saved tests disappeared | Check if you cleared browser data or switched browsers. Tests are stored per-browser per-device. |
| Install button doesn't appear | Make sure you're on HTTPS (or localhost). Some browsers only show the install prompt after a certain level of engagement. |
| Fault counts not updating | Refresh the page. If the problem persists, check browser console for errors. |
| App looks broken on mobile | Make sure your browser supports CSS `100svh` and `env()` functions (all modern browsers do). |
 
---
 
## Technical Details
 
| Aspect | Detail |
|--------|--------|
| **Framework** | None — vanilla HTML, CSS, and JavaScript |
| **Storage** | `localStorage` (browser-based, ~5–10MB limit) |
| **Service Worker** | Cache-first strategy for offline support |
| **Browser Support** | Modern browsers (Chrome 90+, Safari 15+, Firefox 90+, Edge 90+) |
| **File Size** | ~15KB JavaScript, ~9KB CSS, ~350KB image |
| **Dependencies** | Zero |
 
---
 
## License
 
This project is provided as-is for driving instructors and candidates. Use it freely. Driving Test Project

A simple web application for a driving test.
