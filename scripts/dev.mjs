import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const cwd = process.cwd();
const lockPath = path.join(cwd, '.next', 'dev', 'lock');

// Clean up a stale Next.js dev lockfile left behind after an ungraceful stop or container restart.
if (fs.existsSync(lockPath)) {
  try {
    const raw = fs.readFileSync(lockPath, 'utf8');
    const data = JSON.parse(raw);
    const pid = typeof data?.pid === 'number' ? data.pid : null;
    if (pid) {
      try {
        process.kill(pid, 0);
      } catch (err) {
        if (err && err.code === 'ESRCH') {
          fs.rmSync(lockPath, { force: true });
        }
      }
    } else {
      fs.rmSync(lockPath, { force: true });
    }
  } catch {
    try {
      fs.rmSync(lockPath, { force: true });
    } catch {
      // Ignore cleanup errors and let Next.js report if locked.
    }
  }
}

const nextEntry = path.join(cwd, 'node_modules', 'next', 'dist', 'bin', 'next');
const env = { ...process.env, PORT: '3000' };

const child = spawn(
  process.execPath,
  [nextEntry, 'dev', '--port', '3000', '--hostname', '0.0.0.0'],
  {
    cwd,
    env,
    stdio: 'inherit',
  },
);

child.on('error', (err) => {
  console.error('Failed to start Next.js dev server:', err);
  process.exit(1);
});

for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    if (!child.killed) {
      child.kill(sig);
    }
  });
}

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
