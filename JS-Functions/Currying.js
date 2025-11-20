// Closure : A function having access to the parent scope, even after the parent function has closed.

const incrementer = (function() {
    let count = 0; // private variable
    return function() {
        count += 1;
        return count;
    };
})();
console.log(incrementer()); // 1
console.log(incrementer()); // 2

// Currying : A technique of evaluating function with multiple arguments, into sequence of functions with single argument.

function curryAdd(x=12){
    return function(y=5){
        return function(z=7){
            return x + y + z;
        }
    };
}
console.log(curryAdd()(10)(15)); // 37
console.log(curryAdd(20)(10)(15)); // 45    
const add5= curryAdd();
function sum(...numbers)
{
    return numbers.reduce((acc, num) => acc + num, 0);
}
console.log(sum(1,2,3,4,5)); // 15


// fuction chaining : A technique of calling multiple methods in a single line by ensuring that each method returns the current object.

class abc{
    constructor(value){
        this.value=value;
    }   
    add(num){
        this.value += num;
        return this;
    }
    multiply(num){
        this.value *= num;
        return this;
    }
    subtract(num){
        this.value -= num;
        return this;
    }
    getValue(){
        return this.value;
    }
}
const result = new abc(10).add(5).multiply(2).subtract(4).getValue();
console.log(result); // 26

class StringManipulator {
    constructor(value) {
        this.value = value;
    }
    concat(str) {
        this.value += str;
        return this;
    }
    toUpperCase(){
        this.value = this.value.toUpperCase();
        return this;
    }
    getValue(){
        return this.value;
    }
    addMore(str){
        this.value += str;
        return this;
    }
    print(){
        console.log(this.value);
        return this;
    }
}
const strResult = new StringManipulator("hello").concat(" world").toUpperCase().getValue();
console.log(strResult); // "HELLO WORLD"
