// 1. Global counter
let counter = 0;

// 2. Recursive function
function recurse() {
  counter++;
  recurse();
}

// 3. Try/catch around the initial call
try {
  recurse();
} catch (error) {
  console.log("Error:", error.message);
  console.log("Maximum recursion depth:", counter);
}

/////////////////////////////////////////////////////////

const output = document.getElementById("output");

// Function to check if a number is prime
function isPrime(num) {
  if (num < 2) return false;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

// Main function
function findPrimes(n) {
  let currentNumber = 1;

  function checkNext() {
    if (currentNumber > n) {
      alert("Done! All prime numbers found");
      return;
    }
    if (isPrime(currentNumber)) {
      output.innerHTML += currentNumber + "<br>";
    }
    currentNumber++

    setTimeout(checkNext, 0);
  }
  checkNext();
}

findPrimes(10000)