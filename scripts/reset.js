const fs = require('fs').promises;
const path = require('path');

const backupPath = path.join(__dirname, '..', 'data', 'demo.json.bak');
const dataPath = path.join(__dirname, '..', 'data', 'demo.json');

async function resetData() {
  try {
    await fs.copyFile(backupPath, dataPath);
    console.log('Successfully reset the database to its original state.');
  } catch (error) {
    console.error('Failed to reset the database:', error);
    process.exit(1);
  }
}

resetData();
