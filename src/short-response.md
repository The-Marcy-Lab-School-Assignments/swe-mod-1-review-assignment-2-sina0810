# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Read the following code:

```js
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = playlist1;
playlist2.songCount = 15;
console.log(playlist1.songCount);
```

Part A: What will be logged to the console? Why?
- 15 will be logged to the console, because we assigned **playlist2** to **playlist1** which means they are holding the same values. Then we updated the soungCount to 15. 

Part B: How would you modify the code so that reassigning `playlist2.songCount` does NOT affect `playlist1`.songCount? Write the corrected code below your response (we've provided the broken code again for you to fix).

### Response 1

Your response...
- I would just assigned it to an empty object so that way it doesn't effect the `playlist1`.songCount. 

**Corrected Code:**

```js
// fix this!
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = {}
playlist2.songCount = 15;
console.log(playlist2.songCount);
console.log(playlist1.songCount);
```

---

## Prompt 2

```js
const students = [
  { name: "Maya", grade: 92, passed: true },
  { name: "Jamal", grade: 78, passed: true },
  { name: "Destiny", grade: 88, passed: true },
  { name: "Marcus", grade: 95, passed: true }
];
```

For each task below, identify which array method (forEach, filter, map, find, or reduce) you would use.

1. You need to get an array containing only students who scored above 85.
2. You need to find the student named "Destiny" and update their grade to 90.
3. You need to calculate the average grade of all students.
4. You need to create an array of strings in the format: "Maya: 92"

### Response 2

Your response...
- I would use `forEach` to create an array of strings in the format: "Maya: 92"
- I would use `find` to find the student named "Destiny" and update their grade to 90.
- I would use `map` to create an array of strings in the format: "Maya: 92".
- I would use `filter` to  get an array containing only students who scored above 85.
- I would use `reduce` to calculate the average grade of all students.
---

## Prompt 3

We should expect that the code below prints the array `[ 'A', 'B', 'C', 'D' ]` but an error is thrown when the third line of code is executed.

Explain why this error occurs, how to fix it, and provide a suggestion for how to avoid this error in the future.

```js
const letters = ['a', 'b', 'c', 'd'];
const capitalize = (str) => str.toUpperCase();

const upperCaseLetters = letters.map(capitalize);
// Uncaught TypeError: Cannot read properties of undefined (reading 'toUpperCase')

console.log(upperCaseLetters);
```


### Response 3

Your response...
- The reason for the error was that becuase we were trying to call a `capitalize` function inside of `map` function. The `map` call back function will already invoke what has already been saved inside of the `capitalize` variable, so no need to invoke two functions together.  

---

## Prompt 4

Given this code:

```js
const orders = [
  { id: 1, total: 45 },
  { id: 2, total: 23 },
  { id: 3, total: 67 }
];

const grandTotal = orders.reduce((sum, order) => {
  return sum + order.total;
}, 0);
```

- Part A: What will `grandTotal` equal after this code runs?
- Part B: Explain what the `0` at the end of the reduce method does. Why is it important?
- Part C: Walk through what happens in the FIRST iteration of reduce:
    - What is the value of sum?
    - What is the value of order?
    - What gets returned?

### Response 4

Your response...

- After the the `grandTotal` run it'll be equal to 135. 

- The `0` is important becuase each time before the reduce method run the accumulator will start at `0`.
- Before it start at any objects in the array it will be `0` first and then it'll increase.  

- The value of sum is `0` since we are staring at `0`. 
- The value of order is hoding a value for each one of the orders in each object inside of the array. 
- The sum of each one of the `orders.total` gets returned, since we are adding the accumulator for each value and the currentNumber for each order together. 