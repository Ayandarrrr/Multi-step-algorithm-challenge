/*
Algorithm Complexity Analysis

Bubble Sort:
- Time Complexity: O(n²)
- Space Complexity: O(1)

Average Calculation:
- Time Complexity: O(n)

Finding Below Average Students:
- Time Complexity: O(n)

Overall Complexity:
- O(n²) because Bubble Sort dominates.
*/

/**
 * Sorts students by score in descending order using Bubble Sort.
 *
 * @param {Object[]} students - Array of student objects.
 * @returns {Object[]} Sorted array.
 */
function bubbleSortDescending(students) {
  const sorted = [...students];

  for (let i = 0; i < sorted.length - 1; i++) {
    for (let j = 0; j < sorted.length - 1 - i; j++) {
      if (sorted[j].score < sorted[j + 1].score) {
        const temp = sorted[j];
        sorted[j] = sorted[j + 1];
        sorted[j + 1] = temp;
      }
    }
  }

  return sorted;
}

/**
 * Calculates the average score of all students.
 *
 * @param {Object[]} students - Array of student objects.
 * @returns {number} Average score.
 */
function calculateAverage(students) {
  let total = 0;

  for (let i = 0; i < students.length; i++) {
    total += students[i].score;
  }

  return total / students.length;
}

/**
 * Returns students who scored below average.
 *
 * @param {Object[]} students - Array of student objects.
 * @param {number} average - Class average.
 * @returns {Object[]} Students below average.
 */
function getBelowAverageStudents(students, average) {
  const belowAverage = [];

  for (let i = 0; i < students.length; i++) {
    if (students[i].score < average) {
      belowAverage.push(students[i]);
    }
  }

  return belowAverage;
}