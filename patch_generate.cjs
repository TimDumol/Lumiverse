const fs = require('fs');
let content = fs.readFileSync('src/services/generate.service.ts', 'utf8');

const target1 = `    let messageId: string | undefined;
    if (lifecycle.targetMessageId && lifecycle.targetSwipeIdx != null) {`;

const replacement1 = `    if (lifecycle.councilNamedResults?.["grammar_correction"]) {
      try {
        const correctionObj = JSON.parse(lifecycle.councilNamedResults["grammar_correction"]);
        if (correctionObj.needs_correction && correctionObj.corrections) {
          closedContent += \`\\n\\n<lumia_ooc name="Grammar Checker">\${correctionObj.corrections}</lumia_ooc>\`;
        }
      } catch (e) {
        // Fallback if not JSON or parsing fails (e.g. if the model output the string directly despite schema)
        if (lifecycle.councilNamedResults["grammar_correction"].trim()) {
           closedContent += \`\\n\\n<lumia_ooc name="Grammar Checker">\${lifecycle.councilNamedResults["grammar_correction"]}</lumia_ooc>\`;
        }
      }
    }

    let messageId: string | undefined;
    if (lifecycle.targetMessageId && lifecycle.targetSwipeIdx != null) {`;

content = content.replace(target1, replacement1);


const target2 = `      const fullAssistantOutput = fullReasoning
        ? \`\${cotDelimiters.prefix}\${fullReasoning}\${cotDelimiters.suffix}\\n\${fullContent}\`
        : fullContent;`;

const replacement2 = `      let finalFullContent = fullContent;
      if (lifecycle.councilNamedResults?.["grammar_correction"]) {
        try {
          const correctionObj = JSON.parse(lifecycle.councilNamedResults["grammar_correction"]);
          if (correctionObj.needs_correction && correctionObj.corrections) {
            finalFullContent += \`\\n\\n<lumia_ooc name="Grammar Checker">\${correctionObj.corrections}</lumia_ooc>\`;
          }
        } catch (e) {
          if (lifecycle.councilNamedResults["grammar_correction"].trim()) {
             finalFullContent += \`\\n\\n<lumia_ooc name="Grammar Checker">\${lifecycle.councilNamedResults["grammar_correction"]}</lumia_ooc>\`;
          }
        }
      }

      const fullAssistantOutput = fullReasoning
        ? \`\${cotDelimiters.prefix}\${fullReasoning}\${cotDelimiters.suffix}\\n\${finalFullContent}\`
        : finalFullContent;`;

content = content.replace(target2, replacement2);

fs.writeFileSync('src/services/generate.service.ts', content);
