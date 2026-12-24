let price: number[] = [7, 1, 5, 3, 6, 4];
let max: number = 0;
for (let i = 0; i < price.length; i++) {
  for (let j = i + 1; j < price.length; j++) {
    let diff: number = price[j] - price[i];
    if (diff > max) {
      max = diff;
    }
  }
}

console.log(max);