const fs = require('fs');
const path = require('path');

const languages = ['en', 'es', 'fr', 'de'];
const combined = {};

languages.forEach(lang => {
  const filePath = path.join(__dirname, `${lang}.json`);
  if (fs.existsSync(filePath)) {
    const raw = fs.readFileSync(filePath, 'utf8');
    combined[lang] = JSON.parse(raw);
    console.log(`Successfully merged ${lang}.json (${Object.keys(combined[lang]).length} keys)`);
  } else {
    console.warn(`File not found: ${filePath}`);
  }
});

const outputPath = path.join(__dirname, 'localeflow-bulk-translations.json');
fs.writeFileSync(outputPath, JSON.stringify(combined, null, 2), 'utf8');
console.log(`\n🎉 Success! Combined package written to: ${outputPath}`);
