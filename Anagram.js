function isAnagramShort(str1, str2) {
  const format = (str) =>
    str
      .replace(/[^a-z0-9]/gi, '')
      .toLowerCase()
      .split('')
      .sort()
      .join('');

 if(format(str1) === format(str2))
 {
    console.log("It is Anagram")
 }
 else{
    console.log("It is not anagram")
 }

}

function lengthOfLastWord(str) {
  let length = 0;

  for (let i = str.length - 1; i >= 0; i--) {
    if (str[i] !== ' ') {
      length++;
    } else if (length > 0) {
      // Stop once we hit a space after counting the last word
      break;
    }
  }

  return length;
}

console.log(lengthOfLastWord("Hello World  ")); // Output: 5
isAnagramShort("listen", "silent")
