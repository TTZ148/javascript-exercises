function reverseString(string) {
    //Turns the string into an array with 'split("")' seperating each char in the array
    let array = string.split("");
    //Reverses the array
    let reversedArray = array.toReversed();
    //Joins the reversed array into a string
    let result = reversedArray.join("");

    return result;
};

// Do not edit below this line
module.exports = reverseString;
