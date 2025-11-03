// healthReader.js
const fs = require('fs').promises;
const path = require('path');

/**
 * Reads a JSON health file asynchronously and counts total entries
 * @param {string} filePath - Path to the JSON file
 * @returns {Promise<{totalEntries: number}>}
 */
async function healthMetricsCounter(filePath) {
  const absolutePath = path.resolve(filePath);

  try {
    // Read file
    const data = await fs.readFile(absolutePath, 'utf8');

    // Parse JSON
    const healthData = JSON.parse(data);

    // Make sure it's an array
    if (!Array.isArray(healthData)) {
      throw new Error('Invalid JSON structure: expected an array');
    }

    const totalEntries = healthData.length;

    return { totalEntries };
  } catch (err) {
    if (err.code === 'ENOENT') {
      throw new Error('File not found');
    } else if (err instanceof SyntaxError) {
      throw new Error('Invalid JSON file');
    } else {
      throw new Error('Error reading JSON file');
    }
  }
}

module.exports = { healthMetricsCounter };

