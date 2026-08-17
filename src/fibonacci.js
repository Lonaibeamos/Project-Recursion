function fibs(num) {
  console.log("This was printed recursively");

  if (num == 0) {
    return [];
  }
  if (num == 1) {
    return [0];
  }
  let arr = [0, 1];
  for (let i = 2; i < num; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr;
}

const fibsRec = (n) => {
  let arr = [];
  if (n == 0) {
    return [];
  }
  if (n == 1) {
    return [0];
  }
  if (n == 2) {
    return [0, 1];
  }
  let prev = fibsRec(n - 1);
  let beforeprev = fibsRec(n - 2);
  arr = [...prev];
  arr.push(prev[prev.length - 1] + beforeprev[beforeprev.length - 1]);
  return arr;
};
fibsRec(8);
export { fibs, fibsRec };
