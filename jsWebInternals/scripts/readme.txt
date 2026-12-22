ORDER OF EXECUTION

→ The browser reads the HTML top to bottom.

SCRIPT TYPES
1] Normal <script>
   - Stops reading, runs immediately, then reading continues
   - Only sees elements ABOVE it
   - Scope: global (var/function also go on window; let/const don't)

2] defer (with src)
   - Doesn't stop reading; runs after the HTML is fully read
   - Runs in HTML order (not download order)
   - Scope: GLOBAL

3] module (with or without src)
   - Same timing as defer (HTML order, after reading)
   - Scope: PRIVATE to the file (share via export/import)

4] defer WITHOUT src → defer is ignored → acts as a normal script

5] async (with src)
   - Doesn't stop reading; runs as soon as ITS download finishes
   - Order is unpredictable
   - Scope: GLOBAL

EVENTS (in order)
1. readyState "loading"     → HTML is being read, normal scripts run
2. readyState "interactive" → HTML fully read
3. defer + module scripts run
4. DOMContentLoaded         → doesn't wait for async / images
5. readyState "complete"
6. load (on window)         → waits for EVERYTHING: async, images, CSS, iframes

(async can run anywhere between 1 and 6)