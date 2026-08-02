const fs = require('fs');

let content = fs.readFileSync('src/services/generate.service.ts', 'utf8');

const target1 = `    if (lifecycle.councilNamedResults?.["grammar_correction"]) {
      try {
        const correctionObj = JSON.parse(lifecycle.councilNamedResults["grammar_correction"]);
        if (correctionObj.needs_correction && correctionObj.corrections) {
          closedContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${correctionObj.corrections}</lumiaooc>\`;
        }
      } catch (e) {
        // Fallback if not JSON or parsing fails (e.g. if the model output the string directly despite schema)
        if (lifecycle.councilNamedResults["grammar_correction"].trim()) {
           closedContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${lifecycle.councilNamedResults["grammar_correction"]}</lumiaooc>\`;
        }
      }
    }`;

const replacement1 = `    if (lifecycle.councilNamedResults?.["grammar_correction"]) {
      try {
        const correctionObj = JSON.parse(lifecycle.councilNamedResults["grammar_correction"]);
        if (correctionObj && typeof correctionObj === 'object' && correctionObj.needs_correction && correctionObj.corrections) {
          closedContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${correctionObj.corrections}</lumiaooc>\`;
        } else if (typeof correctionObj === 'string' && correctionObj.trim()) {
          closedContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${correctionObj.trim()}</lumiaooc>\`;
        }
      } catch (e) {
        if (lifecycle.councilNamedResults["grammar_correction"].trim()) {
           closedContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${lifecycle.councilNamedResults["grammar_correction"]}</lumiaooc>\`;
        }
      }
    }`;

content = content.replace(target1, replacement1);


const target2 = `      if (lifecycle.councilNamedResults?.["grammar_correction"]) {
        try {
          const correctionObj = JSON.parse(lifecycle.councilNamedResults["grammar_correction"]);
          if (correctionObj.needs_correction && correctionObj.corrections) {
            finalFullContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${correctionObj.corrections}</lumiaooc>\`;
          }
        } catch (e) {
          if (lifecycle.councilNamedResults["grammar_correction"].trim()) {
             finalFullContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${lifecycle.councilNamedResults["grammar_correction"]}</lumiaooc>\`;
          }
        }
      }`;

const replacement2 = `      if (lifecycle.councilNamedResults?.["grammar_correction"]) {
        try {
          const correctionObj = JSON.parse(lifecycle.councilNamedResults["grammar_correction"]);
          if (correctionObj && typeof correctionObj === 'object' && correctionObj.needs_correction && correctionObj.corrections) {
            finalFullContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${correctionObj.corrections}</lumiaooc>\`;
          } else if (typeof correctionObj === 'string' && correctionObj.trim()) {
            finalFullContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${correctionObj.trim()}</lumiaooc>\`;
          }
        } catch (e) {
          if (lifecycle.councilNamedResults["grammar_correction"].trim()) {
             finalFullContent += \`\\n\\n<lumiaooc name="Grammar Checker">\${lifecycle.councilNamedResults["grammar_correction"]}</lumiaooc>\`;
          }
        }
      }`;

content = content.replace(target2, replacement2);

// Fix the tag if it's currently lumia_ooc
content = content.replace(/<lumia_ooc name="Grammar Checker">/g, '<lumiaooc name="Grammar Checker">');
content = content.replace(/<\/lumia_ooc>/g, '</lumiaooc>');

fs.writeFileSync('src/services/generate.service.ts', content);
