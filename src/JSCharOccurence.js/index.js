const inputVal = 'aaabbcccaa';

const countLetters = (word) => {
  const count = {};
  for (let i = 0; i < word.length; i++) {
    const currentLetter = word[i];
    const prevValue = word[i - 1];
    
    if (currentLetter !== prevValue) {
      count[currentLetter] = 1;
    } else {
      count[currentLetter]++;
    }
  }

  return count;
};

const countLetters2 = (word) => {
  const count = {};

  word.split('').forEach((letter) => {
    count[letter] = count[letter] ? ++count[letter] : 1;
  });

  return count;
};
console.log(countLetters(inputVal));
console.log(countLetters2(inputVal));

const input = [0, 1, 2, 4, 2, 4, 1, 7, 84, 0];
const output = input.filter((item, i, arr) => {
  return arr.indexOf(item) === i;
});
console.log(output);
