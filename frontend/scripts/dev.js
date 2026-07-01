const { spawn } = require('child_process');
const path = require('path');

const next = spawn('npx', ['next', 'dev', '-H', '127.0.0.1'], {
  cwd: path.join(__dirname, '..'),
  shell: true,
  stdio: ['inherit', 'pipe', 'inherit'] // pipe stdout, inherit stdin and stderr
});

next.stdout.on('data', (data) => {
  const lines = data.toString().split('\n');
  lines.forEach(line => {
    // Filter out verbose HTTP request log lines (e.g. GET, HEAD, POST requests)
    const trimmed = line.trim();
    if (
      trimmed.includes('HEAD /') || 
      trimmed.includes('GET /') || 
      trimmed.includes('POST /') ||
      /^(?:GET|HEAD|POST)\s+\//.test(trimmed)
    ) {
      return;
    }
    console.log(line.replace(/\r$/, ''));
  });
});

process.on('SIGINT', () => {
  next.kill('SIGINT');
  process.exit();
});

process.on('SIGTERM', () => {
  next.kill('SIGTERM');
  process.exit();
});
