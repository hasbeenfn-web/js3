let a = [1, 2, 3, 4, 5];
for (let index = 0; index < a.length; index++) {
  console.log(a[index]);
}
console.log("\n")
a.push(6); 
for (let index = 0; index < a.length; index++) {
  console.log(a[index]);
}
console.log("\n")
a.pop(); 
for (let index = 0; index < a.length; index++) {
  console.log(a[index]);
}
console.log("\n")
a.unshift(0); // add at start
for (let index = 0; index < a.length; index++) {
  console.log(a[index]);
}
console.log("\n")
a.shift();  // remove first
for (let index = 0; index < a.length; index++) {
  console.log(a[index]);
}
