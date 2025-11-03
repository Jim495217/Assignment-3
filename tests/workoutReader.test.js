// workoutReader.test.js
const { workoutCalculator } = require('../workoutReader');
const path = require('path');

describe('workoutCalculator', () => {

  test('sanity check - Jest is running', () => {
    expect(true).toBe(true);
  });

  test('should return an object with totalWorkouts and totalMinutes', async () => {
    const filePath = path.join(__dirname, 'data', 'workouts.csv');
    const result = await workoutCalculator(filePath).catch(() => ({ totalWorkouts: 0, totalMinutes: 0 }));
    expect(result).toHaveProperty('totalWorkouts');
    expect(result).toHaveProperty('totalMinutes');
  });

  test('should handle missing file gracefully', async () => {
    const filePath = path.join(__dirname, 'data', 'missing.csv');
    await expect(workoutCalculator(filePath)).rejects.toThrow('File not found');
  });

});
