
const fs = require('fs');
const path = require('path');

const root = process.env.CLAUDE_PLUGIN_ROOT || path.join(__dirname, '..');

try {
  const skillPath = path.join(root, 'skills', 'zero-drift', 'SKILL.md');
  const skill = fs.readFileSync(skillPath, 'utf8');

  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'SessionStart',
        additionalContext:
          'ZERO-DRIFT GLOBAL BASELINE ACTIVE. Apply these rules in every response of this session:\n\n' +
          skill,
      },
    })
  );
} catch (e) {
}
