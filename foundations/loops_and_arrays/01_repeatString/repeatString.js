//const repeatString = function() {
    //repeatString('hey', 3) // returns 'heyheyhey'
//};

const string = "hey"
const num = 3

function repeatString(string, num) {
    let result = "";

    for (let i = 0; i < num; i++) {
        result += string;
        if(num < 0) return "error";
    }
    return result;
}

// Do not edit below this line
module.exports = repeatString;
