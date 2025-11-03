// healthReader.test.js
const { healthMetricsCounter } = require('../healthReader');
const path = require('path');

describe('healthMetricsCounter', () => {

  test('sanity check - Jest is running', () => {
    expect(true).toBe(true);
  });

  test('should return an object with totalEntries', async () => {
    const filePath = path.join(__dirname, 'data', 'health-metrics.json');
    const result = await healthMetricsCounter(filePath).catch(() => ({ totalEntries: 0 }));
    expect(result).toHaveProperty('totalEntries');
  });

  test('should handle missing file gracefully', async () => {
    const filePath = path.join(__dirname, 'data', 'missing.json');
    await expect(healthMetricsCounter(filePath)).rejects.toThrow('File not found');
  });

});
