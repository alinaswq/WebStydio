// Завданння 1

let i = 1;

while (i <= 10) {
  console.log(i);
i++;
}

// Завданння 2

for (let i = 2; i <= 20; i++) {
  if (i % 2 !== 0) {
    continue; 
  }
  console.log(i);
}

// Завданння 3

for (let i = 1; i <= 10; i++) {
  console.log(`7 x ${i} = ${7 * i}`);
}

// Завданння 4

let n = 10;

for (let i = 1; i <= 100; i++) {
  if (i >= n) {
    break;
  }
  console.log(i);
}

// Завданння 5

while (i <= 20) {
  if (i % 3 === 0) {
    i++;
    continue; // пропускаємо кратні 3
  }
  
  console.log(i);
  i++;
}