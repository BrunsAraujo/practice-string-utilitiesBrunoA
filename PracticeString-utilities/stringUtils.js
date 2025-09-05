//Task1 - Capitalize(str)
function capitalize(str = '') {
  if (typeof str !== 'string') return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
//console.log(capitalize("testing123"));
//Task 2- Reverse(str)
function reverse (str =``) {
    if (typeof str !== `string`) return ``;
    return [...str].reverse().join("");
}
//console.log(reverse("testing123"));
//Task 3 - Contains(str,subtr)
function contains(str, substr) {
    if (typeof str !== "string" || typeof substr !== "string") {
        return false;
    }
    return str.includes(substr);
}
//console.log(contains("testing123"));
    //export function
module.exports = { 
capitalize : capitalize,
reverse : reverse,
contains : contains,
}