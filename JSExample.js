function array_into_chunks(array, size) {
  const arr = [];
  for (let i = 0; i < array.length; i += size) {
    const chunk = array.slice(i, i + size);
    arr.push(chunk);
  }
  return arr;
}
const array = [1, 6, 7, 3, 5, 9, 4];
console.log(array_into_chunks(array, 2));

// if duplicate appears in the arr it returs true

// const arr = [1, 2, 3, 4, 5];
// const result = arr.filter((item, i, arr) => {
//   return arr.indexOf(item) === i;
// });
// if (result === '' || result === undefined) {
//   console.log('true');
// } else {
//   console.log('flase');
// }
