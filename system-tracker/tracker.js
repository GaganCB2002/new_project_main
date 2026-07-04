import activeWin from 'active-win';
import fetch from 'node-fetch';

const TRACKING_INTERVAL_MS = 10000; // Log every 10 seconds
const API_URL = 'http://localhost:3000/api/tracking/log';

let lastWindow = null;
let activeStartTime = Date.now();

console.log("🚀 LifeOS System Tracker Started...");
console.log(`Monitoring active windows every ${TRACKING_INTERVAL_MS / 1000} seconds.\n`);

async function sendLog(windowTitle, appName, durationMs) {
  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        windowTitle,
        appName,
        durationMs
      })
    });
    console.log(`[LOG SENT] ${appName}: "${windowTitle}" for ${Math.round(durationMs/1000)}s`);
  } catch (error) {
    console.error(`[ERROR] Failed to send log: ${error.message}`);
  }
}

async function trackWindow() {
  try {
    const active = await activeWin();
    if (!active) return;
    
    const currentWindow = `${active.owner.name}::${active.title}`;
    const now = Date.now();

    // If the window changed, log the previous window's duration
    if (lastWindow && lastWindow.id !== currentWindow) {
      const durationMs = now - activeStartTime;
      await sendLog(lastWindow.title, lastWindow.appName, durationMs);
      activeStartTime = now;
    }
    
    lastWindow = {
      id: currentWindow,
      title: active.title,
      appName: active.owner.name,
    };
  } catch (err) {
    console.error("Tracking Error:", err);
  }
}

// Start polling
setInterval(trackWindow, TRACKING_INTERVAL_MS);

// Handle graceful exit
process.on('SIGINT', async () => {
  if (lastWindow) {
    const durationMs = Date.now() - activeStartTime;
    await sendLog(lastWindow.title, lastWindow.appName, durationMs);
  }
  console.log("\nTracker stopped safely.");
  process.exit(0);
});
