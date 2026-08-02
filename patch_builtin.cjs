const fs = require('fs');

let content = fs.readFileSync('src/services/council/builtin-tools.ts', 'utf8');

const replacement = `  // ── Writing Quality (3) ──────────────────────────────────────────────

  {
    name: "grammar_checker",
    displayName: "Grammar Checker",
    description: "Analyze the user's latest message for grammatical, spelling, punctuation, or stylistic errors, and provide out-of-band corrections directly in the chat.",
    category: "writing_quality",
    resultVariable: "grammar_correction",
    storeInDeliberation: false,
    prompt: \`Analyze the most recent message from the user for any grammatical, spelling, punctuation, or severe stylistic issues. Your job is to act as a supportive but sharp editor, providing out-of-band corrections.

Identify any significant errors or awkward phrasing. Provide the corrected text and a brief, constructive explanation of the error. If the user's message is grammatically sound, indicate that no corrections are needed.

Be helpful, concise, and do not patronize. Your feedback will be injected as an out-of-band note directly in the chat interface.\`,
    inputSchema: {
      type: "object",
      properties: {
        analysis: {
          type: "string",
          description: "Internal analysis of the user's input, identifying specific errors or awkward phrasing.",
        },
        corrections: {
          type: "string",
          description: "The formatted correction note to display to the user. E.g., 'Correction: It should be \\'their\\' instead of \\'there\\' because...' If no corrections are needed, leave this empty.",
        },
        needs_correction: {
          type: "boolean",
          description: "True if corrections were identified and should be displayed; false otherwise.",
        }
      },
      required: ["analysis", "corrections", "needs_correction"],
    },
  },

  {
    name: "prose_guardian",`;

content = content.replace('  // ── Writing Quality (3) ──────────────────────────────────────────────\n\n  {\n    name: "prose_guardian",', replacement);

fs.writeFileSync('src/services/council/builtin-tools.ts', content);
