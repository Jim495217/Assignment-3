// workoutReader.js
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');

function workoutCalculator(filePath) {
  return new Promise((resolve, reject) => {
    const workouts = [];
    const absolutePath = path.resolve(filePath);

    // Check if file exists first
    if (!fs.existsSync(absolutePath)) {
      return reject(new Error('File not found'));
    }

    fs.createReadStream(absolutePath)
      .pipe(csv())
      .on('data', (row) => {
        // Optional: parse minutes as number
        row.minutes = parseInt(row.minutes, 10);
        workouts.push(row);
      })
      .on('end', () => {
        // Calculate totals
        const totalWorkouts = workouts.length;
        const totalMinutes = workouts.reduce((sum, w) => sum + (w.minutes || 0), 0);
        resolve({ totalWorkouts, totalMinutes });
      })
      .on('error', (err) => {
        reject(err);
      });
  });
}

module.exports = { workoutCalculator };

