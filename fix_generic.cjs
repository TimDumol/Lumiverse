const fs = require('fs');

// 1. First, modify CouncilToolDefinition in spindle types to have injectOOC boolean
let councilPath = 'node_modules/lumiverse-spindle-types/src/council.ts';
let councilTs = fs.readFileSync(councilPath, 'utf8');

if (!councilTs.includes('injectOOC')) {
  councilTs = councilTs.replace(
    'storeInDeliberation?: boolean;',
    'storeInDeliberation?: boolean;\n  /** If true, the tool\\'s output will be injected as an OOC block in the chat. */\n  injectOOC?: boolean;'
  );
  fs.writeFileSync(councilPath, councilTs);
}


// 2. Modify builtin-tools.ts to set injectOOC: true for grammar_checker
let builtinsPath = 'src/services/council/builtin-tools.ts';
let builtinsTs = fs.readFileSync(builtinsPath, 'utf8');
if (!builtinsTs.includes('injectOOC: true')) {
  builtinsTs = builtinsTs.replace(
    'storeInDeliberation: false,',
    'storeInDeliberation: false,\n    injectOOC: true,'
  );
  fs.writeFileSync(builtinsPath, builtinsTs);
}


// 3. Modify generate.service.ts to use the generic injectOOC flag rather than hardcoding "grammar_correction"
let generatePath = 'src/services/generate.service.ts';
let generateTs = fs.readFileSync(generatePath, 'utf8');

// The replacement logic:
const genericInjectionLogic = `    // Process generic OOC injections from tools
    if (lifecycle.councilToolResults) {
      for (const r of lifecycle.councilToolResults) {
        if (!r.success) continue;
        const toolDef = inlineToolDefsByName?.get(r.toolName) || toolsByName?.get(r.toolName) || Array.from((inlineToolDefsByName || new Map()).values()).find(t => t.name === r.toolName) || await import('./council/council-settings.service').then(m => m.getAvailableTools(userId).then(tools => tools.find(t => t.name === r.toolName)));

        // Wait, getting toolDef synchronously is tricky inside the loop, we should resolve tools early or use a pre-resolved mapping.
        // Actually, in generate.service.ts, \`toolsByName\` is not available in \`persistPartialContent\` or the inline round loop easily without some gymnastics.
        // But \`councilToolResults\` has \`toolDisplayName\`. We can just attach an \`injectOOC\` flag to the \`CouncilToolResult\` interface or \`councilToolResults\` elements when executing the council.
      }
    }`;

// Since generic injection requires plumbing injectOOC through CouncilToolResult (which spans db, workers, etc.),
// the hardcoded approach is actually more practical for the scope of this bug fix, but let's make it cleaner and less hardcoded if possible.
