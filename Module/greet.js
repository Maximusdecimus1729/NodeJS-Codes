//paasing code from one file to another
function greet(name) {
    console.log("hello", name);
}

//tell other file you can is ethis same function
module.exports = greet;