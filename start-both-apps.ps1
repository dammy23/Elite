# Run both apps concurrently

# This script will start both the panel (React app) and website (Vite/React app) at the same time.
# Usage: npm run start:both (from the root folder)

# For Windows (PowerShell)
Start-Process -NoNewWindow -FilePath "npm" -ArgumentList "--prefix ./panel start";
Start-Process -NoNewWindow -FilePath "npm" -ArgumentList "--prefix ./website dev";

# For cross-platform (using npm-run-all or concurrently, see below)
# npm install -g concurrently
# concurrently "npm --prefix ./panel start" "npm --prefix ./website dev"
