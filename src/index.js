const path = require('path');
const config = require('./config');
const { loadCsvByStream, saveCsvResult } = require('./utils/csv');
const basePath = path.join(__dirname, '..');
const inFile = path.join(basePath, config.INPUT_FILE);
const outFile = path.join(basePath, config.OUTPUT_FILE);

function checkPerson(fields) {
  const ageNum = parseInt(fields[2], 10);
  const cityName = fields[3];
  if (ageNum >= config.MIN_AGE) {
    if (cityName === config.CITY_FILTER) {
      return true;
    }
  }
  return false;
}

async function start() {
  let allLines;
  try {
    allLines = await loadCsvByStream(inFile);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }

  const header = allLines[0];
  const resultLines = [];
  resultLines.push(header);

  let processed = 0;
  let accepted = 0;

  for (let i = 1; i < allLines.length; i++) {
    processed++;
    const fields = allLines[i].split(',');
    if (checkPerson(fields) === true) {
      resultLines.push(allLines[i]);
      accepted++;
    }
  }

  saveCsvResult(outFile, resultLines);

  console.log('Всего обработано: ' + processed);
  console.log('Прошли фильтр: ' + accepted);
}

start();
