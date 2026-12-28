//const repeatString = function() {
    //repeatString('hey', 3) // returns 'heyheyhey'
//};

const hey = "hey"
const times = 3

function repeatString(hey, times) {
    let result = "";
    for (let i = 0; i < times; i++) {
        result += hey;
    }
    return result;
}

// Do not edit below this line
module.exports = repeatString;
