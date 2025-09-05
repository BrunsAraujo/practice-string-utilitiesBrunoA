//Import stringUtils
const { capitalize, reverse, contains } = require('./stringUtils');

// Test capitalize
console.log(capitalize('hello'));       // Output: Hello
console.log(capitalize(''));            // Output: ''
console.log(capitalize(undefined));     // Output: ''

// Test reverse
console.log(reverse('world'));          // Output: dlrow
console.log(reverse(''));               // Output: ''
console.log(reverse(null));             // Output: ''

// Test contains
console.log(contains('JavaScript', 'Script')); // Output: true
console.log(contains('JavaScript', 'script')); // Output: false (case-sensitive)
console.log(contains('', 'a'));                // Output: false
console.log(contains(undefined, 'a'));         // Output: false



