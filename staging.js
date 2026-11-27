// Deploys a preview and points the fixed staging address at it. Never touches production.
const { execSync } = require('child_process');

const STAGING = 'puregem-staging.vercel.app';
const run = (cmd) => execSync(cmd, { cwd: __dirname, encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit'] });

const url = (run('vercel deploy --yes').match(/https:\/\/[\w.-]+\.vercel\.app/) || [])[0];
if (!url) throw new Error('No preview URL in the deploy output');

run(`vercel alias set ${url} ${STAGING}`);
console.log(`Staging updated: https://${STAGING}`);
