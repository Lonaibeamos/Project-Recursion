export default function mergeSort(arr) {
  let result = [];
  if (arr.length == 0) {
    return [];
  }
  if (arr.length == 1) {
    return arr;
  }
  let sortedLeft = [];
  let sortedRight = [];
  for (let i = 0; i < arr.length; i++) {
    if (i < Math.floor(arr.length / 2)) {
      sortedLeft.push(arr[i]);
    } else {
      sortedRight.push(arr[i]);
    }
  }
  let splitLeft = mergeSort(sortedLeft);
  let splitRight = mergeSort(sortedRight);
  while (splitLeft.length !== 0 && splitRight.length !== 0) {
    if (splitLeft[0] < splitRight[0]) {
      result.push(splitLeft[0]);
      splitLeft.shift();
    } else {
      result.push(splitRight[0]);
      splitRight.shift();
    }
  }
  if (splitLeft.length !== 0) {
    result = result.concat(splitLeft);
  }
  if (splitRight.length !== 0) {
    result = result.concat(splitRight);
  }
  return result;
}
