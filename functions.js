// first function

function sayHellow()
{
    console.log("Hello");
}

sayHellow();



// second func


function wellcomeUser(name){
    name = "wellcome";

    console.log(name);

}

wellcomeUser();

// third func

function subtract(a,b)
{

    console.log(a-b);
}
subtract(20,10);


//  fourth funct


function square(number){
    return (number*number);
}

console.log(square(9));


// fifth func 


function profile(name, age, likescoding){

    console.log(`Name: ${name}, Age: ${age}, Likes Coding: ${likescoding}`);

}
profile('mahad', 25, true);

// 6 func

function greetWithTime(name, timeOfDay = "morning")
{
     console.log(`Good ${timeOfDay}, ${name}!`);
}
greetWithTime("mahad");



// 7 func
function Calculator(a,b, operator)
{
    if(operator === "add")
    {
        return (a + b);

    }
    else if(operator === "subtract")
    {
        return (a - b);

    }
    else if(operator === "multiply")
    {
        return (a * b);

    }
    else if(operator === "divide")
    {
        return (a/b);

    }
    else 
    {
        return null;

    }

}

console.log(Calculator(23,50,"multiply"));




// 8 func
const squaree = (number) => number*number;

console.log(squaree(9));



// 9 func

//Write a function called isAdult(age) that returns true if age ≥ 18, otherwise false. 
// Then use it inside your profile function to say whether the person is an adult or not. 

function  isAdult(age)
{
    if(age >= 18)
    {
        return true;

    }
    else if(age < 18)
    {
        return false;
    }
}


console.log(isAdult(100));