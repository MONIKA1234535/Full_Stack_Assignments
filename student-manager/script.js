// Array of student objects
const students = [
  {
    name: "Monika",
    marks: [85, 90, 78]
  },
  {
    name: "Rahul",
    marks: [70, 88, 92]
  },
  {
    name: "Anjali",
    marks: [95, 80, 85]
  }
];

// Function to calculate average
function calculateAverage(marks) {
  let sum = 0;

  for (let i = 0; i < marks.length; i++) {
    sum += marks[i];
  }

  return sum / marks.length;
}

// Display student data
for (let i = 0; i < students.length; i++) {
  let student = students[i];
  let avg = calculateAverage(student.marks);

  console.log("Name:", student.name);
  console.log("Marks:", student.marks);
  console.log("Average:", avg.toFixed(2));
  console.log("----------------------");
}