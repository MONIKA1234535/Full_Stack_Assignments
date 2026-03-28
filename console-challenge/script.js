// Calculator Functions

function add(a, b) {
  console.log("Addition:", a + b);
}

function subtract(a, b) {
  console.log("Subtraction:", a - b);
}

function multiply(a, b) {
  console.log("Multiplication:", a * b);
}

function divide(a, b) {
  if (b === 0) {
    console.log("Cannot divide by zero");
  } else {
    console.log("Division:", a / b);
  }
}

// Test the functions
add(10, 5);
subtract(10, 5);
multiply(10, 5);
divide(10, 5);

// Bonus: Advanced Calculator using switch

function calculator(a, b, operator) {
  switch (operator) {
    case "+":
      console.log("Result:", a + b);
      break;
    case "-":
      console.log("Result:", a - b);
      break;
    case "*":
      console.log("Result:", a * b);
      break;
    case "/":
      if (b === 0) {
        console.log("Cannot divide by zero");
      } else {
        console.log("Result:", a / b);
      }
      break;
    default:
      console.log("Invalid operator");
  }
}

// Test advanced calculator
calculator(20, 4, "+");
calculator(20, 4, "-");
calculator(20, 4, "*");
calculator(20, 4, "/");