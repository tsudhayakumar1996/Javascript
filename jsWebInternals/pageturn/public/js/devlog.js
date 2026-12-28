// devlog('message') -> logs "[ 123ms] message" in the console.
// The number is the time since the page started loading.
// Classic script, so `devlog` becomes a global (window.devlog) that every script can use.
function devlog(message) {
  const ms = Math.round(performance.now()).toString().padStart(5, ' ');
  console.log(`[${ms}ms] ${message}`);
}
