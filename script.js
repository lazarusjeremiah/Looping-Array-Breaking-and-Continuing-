const jerry = [
  'Jerry',
  'Lazarus',
  2025 - 2005,
  'programmer',
  ['Michael','Peter','Steven'],
  true
];

const types = [];

//started with zero because array counts from zero
for(let i = 0; i < jerry.length; i++) {
  // Reading from jerry array
  console.log(jerry[i], typeof jerry[i]);

  // Filling types array (method 1)
  //types[i] = typeof jerry[i];

  //(method 2)
  types.push(typeof jerry[i]);
}

console.log(types);

const years = [1991, 2007, 1969, 2020];
const ages = [];

//using push method to fill the empty ages array
for (let i = 0; i < years.length; i++) {
 ages.push(2025 - years[i]);
}
console.log(ages);

/* Continue */
console.log('--- ONLY STRINGS ---');
for(let i = 0; i < jerry.length; i++) {
  if(typeof jerry[i] !== 'string') continue;

  console.log(jerry[i], typeof jerry[i]);
}

/* Break */
console.log('--- BREAK WITH NUMBER ---');
for(let i = 0; i < jerry.length; i++) {
  if(typeof jerry[i] === 'number') break;

  console.log(jerry[i], typeof jerry[i]);
}
