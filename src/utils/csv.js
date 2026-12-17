const fs = require('fs');
const path = require('path');

function loadCsvByStream(csvPath) {
  return new Promise(function (resolve, reject) {
    if (fs.existsSync(csvPath) === false) {
      reject(new Error('Файл не найден: ' + csvPath));
      return;
    }

    const stream = fs.createReadStream(csvPath, 'utf8');
    let buffer = '';
    const lines = [];

    stream.on('data', function (piece) {
      buffer += piece;
    });

    stream.on('end', function () {
      const rawLines = buffer.split(/\r?\n/);
      for (let i = 0; i < rawLines.length; i++) {
        if (rawLines[i] !== '') {
          lines.push(rawLines[i]);
        }
      }
      resolve(lines);
    });

    stream.on('error', function (e) {
      reject(e);
    });
  });
}

function saveCsvResult(csvPath, linesToSave) {
  const dirName = path.dirname(csvPath);
  if (fs.existsSync(dirName) === false) {
    fs.mkdirSync(dirName, { recursive: true });
  }
  fs.writeFileSync(csvPath, linesToSave.join('\n') + '\n');
}

module.exports = {
  loadCsvByStream,
  saveCsvResult
};
