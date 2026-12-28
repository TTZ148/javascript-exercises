//const repeatString = function() {
    //repeatString('hey', 3) // returns 'heyheyhey'
//};

function repeatString(string, num) {
    let result = "";

    if(num < 0) return "ERROR";

    for (let i = 0; i < num; i++) {
        result += string;
    }
    return result;
}

// Do not edit below this line
module.exports = repeatString;
