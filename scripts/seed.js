const fs = require('fs').promises;
const path = require('path');

const backupPath = path.join(__dirname, '..', 'data', 'demo.json.bak');
const dataPath = path.join(__dirname, '..', 'data', 'demo.json');

async function seedData() {
  try {
    await fs.copyFile(backupPath, dataPath);
    console.log('Successfully seeded the database with initial data.');
  } catch (error) {
    console.error('Failed to seed the database:', error);
    process.exit(1);
  }
}

seedData();
