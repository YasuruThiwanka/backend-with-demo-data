const fs = require('fs').promises;
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data', 'demo.json');

/**
 * Reads the entire database from the JSON file.
 * @returns {Promise<object>} A promise that resolves to the parsed JSON data.
 */
const readData = async () => {
  try {
    const data = await fs.readFile(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data file:', error);
    // In a real-world scenario, you might want to handle this more gracefully,
    // maybe by returning a default structure or throwing a more specific error.
    throw new Error('Could not read data file.');
  }
};

/**
 * Writes data to the JSON file atomically.
 * It first writes to a temporary file and then renames it to the original file.
 * This prevents data corruption if the write process is interrupted.
 * @param {object} data The JavaScript object to write to the file.
 * @returns {Promise<void>} A promise that resolves when the write is complete.
 */
const writeData = async (data) => {
  const tempPath = dataPath + '.tmp';
  try {
    // Write to a temporary file
    await fs.writeFile(tempPath, JSON.stringify(data, null, 2), 'utf8');
    // Atomically rename the temporary file to the actual file
    await fs.rename(tempPath, dataPath);
  } catch (error) {
    console.error('Error writing data file atomically:', error);
    // If an error occurs, try to clean up the temporary file
    try {
      await fs.unlink(tempPath);
    } catch (cleanupError) {
      // Log cleanup error but don't throw it, as the primary error is more important
      console.error('Error cleaning up temporary file:', cleanupError);
    }
    throw new Error('Could not write data file.');
  }
};

module.exports = { readData, writeData };
