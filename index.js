// problem 1
function reverseString(word) {
  const letters = word.split("");
  const reversedLetters = letters.reverse();
  return reversedLetters.join("");
}

// problem 2
function countVowel(word) {
  const vowels = ["a", "e", "i", "o", "u"];
  const lowercaseWord = word.toLowerCase();

  let vowelsCount = 0;

  for (const letter of lowercaseWord) {
    if (vowels.includes(letter)) {
      vowelsCount++;
    }
  }
  return vowelsCount;
}

// problem 3
function checkPalindrome(word) {
  const reversedWord = word.split("").reverse().join("");
  return word.toLowerCase() === reversedWord.toLowerCase();
}

// problem 4
function getLargestNumber(numbers) {
  if (numbers.length === 0) {
    return null;
  }
  const largestNumber = Math.max(...numbers);
  return largestNumber;
}

// problem 5
function removeDuplicates(numbers) {
  const uniqueNumbers = [];

  for (const number of numbers) {
    if (!uniqueNumbers.includes(number)) {
      uniqueNumbers.push(number);
    }
  }

  return uniqueNumbers;
}

// problem 6
function sum(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

// problem 7
function getEvenNumbers(numbers) {
  const evenNumbers = numbers.filter((number) => number % 2 === 0);
  return evenNumbers;
}

// problem 8
function capitalizeFirstLetter(sentence) {
  const words = sentence.split(" ");

  const capitalizeWords = words.map(
    (word) => word.charAt(0).toUpperCase() + word.slice(1)
  );

  return capitalizeWords.join(" ");
}

// problem 9
function getFactorial(number) {
  let factorial = 1;

  if (number < 0) {
    return null;
  }

  if (number === 0) {
    factorial = 1;
  } else {
    for (let i = number; i >= 1; i--) {
      factorial = factorial * i;
    }
  }
  return factorial;
}

// problem 10
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else {
      console.log(i);
    }
  }
}