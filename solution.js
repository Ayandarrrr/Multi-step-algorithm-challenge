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
/**
 * Analyzes student scores and returns:
 * - Top 3 scorers
 * - Class average
 * - Students below average
 *
 * @param {Object[]} students - Array of student objects.
 * @returns {Object} Analysis results.
 */
function analyzeStudents(students) {
  const sortedStudents = bubbleSortDescending(students);

  const top3 = sortedStudents.slice(0, 3);

  const average = calculateAverage(students);

  const belowAverage = getBelowAverageStudents(
    students,
    average
  );

  return {
    top3,
    average,
    belowAverage
  };
}

const students = [
  { name: "Tina", score: 85 },
  { name: "Tony", score: 92 },
  { name: "Naledi", score: 78 },
  { name: "Shadrack", score: 95 },
  { name: "Qhawekazi", score: 88 }
];

const result = analyzeStudents(students);

console.log(result);

console.assert(
  result.top3.length === 3,
  "Top 3 should contain 3 students"
);

console.assert(
  result.top3[0].score === 95,
  "Highest score should be first"
);

console.assert(
  result.average === 87.6,
  "Average should be 87.6"
);

console.assert(
  result.belowAverage.length === 2,
  "Should have 2 students below average"
);

console.assert(
  result.belowAverage[0].name === "Tina",
  "Tina should be below average"
);