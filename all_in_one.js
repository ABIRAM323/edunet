
//############# THIS CONTAINS ALL THE JS  ##################

//################### CALL NECESSARY FUNCTIONS  ###########################
//**UN COMMENT NECESSARY LOOPS FROM LOOP FUNCTIONS TO RUN EACH **
//RUN EACH LOOP SEPARATELY

// ODD OR EVEN
function odd_even() {
    var num1 = Number(prompt("Enter a number"))

    if (num1 % 2 == 0) {
        document.writeln("Even")
    }
    else {
        document.writeln("ODD")
    }

}

//LARGEST AMONG 2
function largest2() {
    var num1 = Number(prompt("Enter a number1"))
    var num2 = Number(prompt("Enter a number2"))
    if (num1 > num2) {
        document.writeln("<h1>largest is", num1)
    }
    else {
        document.writeln("largest is ", num2)
    }
}
//LARGEST AMONG 3

function testlargest3() {
    var num1 = Number(prompt("Enter a number1"))
    var num2 = Number(prompt("Enter a number2"))
    var num3 = Number(prompt("Enter a number3"))
    if (num1 > num2 && num1 > num3) {
        document.writeln("<h1>largest is", num1)

    }
    else if (num2 > num1 && num2 > num3) {
        document.writeln("largest is ", num2)
    }
    else {
        document.writeln("largest is ", num3)
    }

}


//OPERATORS
function operators_1() {
    let a = 10
    let b = "10"
    console.log(a == b);//weak equality operator
    //compares only the value
    console.log(a === b);//strict equality operator
    //compares the value and type
}


//VARIABLES

function testvariable() {
    //ES6 const,let
    var num1 = 10
    let num2 = 20
    const num3 = 30
    num1 = 11
    num2 = 29
    //num3=81// you cannot modify/reassign values of// constants
    var num1 = 10//can re-declare var
    // let num2=90//cannot re-declare let
    //const num3=90//cannot re declare const
    if (true) {
        var x = 10
        let y = 20
        const z = 90
        console.log("inside")//every thing is accessible inside the block
        console.log("x", x)
        console.log("y", y)
        console.log("z", z)
    }
    console.log("Outside")
    console.log("x", x)
    console.log("y", y)// let declared inside a block can be only called inside the block
    console.log("z", z)
}


// VARIABLE HOISTING
function variable_hoisting() {
    //*************HOISTING*************
    //console.log(a);//error
    //console.log(b);//error
    console.log(c);//undefined
    let a = 10
    const b = 10
    var c = 10
    //Variable hoisting happens for var declarations-all the var declarations are moved to the top of the program/scope
}

//##  EXAMPLE  ##
function testbill() {
    var bill_amount = Number(prompt("Enter the Bill Amount....!"))
    if (bill_amount < 1000) {
        document.writeln("<h1>No Discount please purchase for another Rs", 1000 - bill_amount)
        payable = bill_amount
        document.writeln("<h1>Payable amount :", payable)
    }
    else if (1000 < bill_amount <= 3000) {
        var payable = bill_amount - (bill_amount * 0.05)
    }
    else if (3000 < bill_amount <= 6000) {
        var payable = bill_amount - (bill_amount * 0.10)
    }
    else if (bill_amount > 6000) {
        var payable = bill_amount - (bill_amount * .15)
    }
    if (bill_amount > 1000)
        document.writeln("<h1>Payable amount after discount :", payable)
}

//##  SWITCH CASE  ##
function testswitch() {

    let char = "a"
    switch (char) {
        case 'a':
            document.writeln("vowel<br>")
            break;
        case 'e':
            document.writeln("vowel<br>")
            break;
        case 'i':
            document.writeln("vowel<br>")
            break;
        case 'o':
            document.writeln("vowel<br>")
            break;
        case 'u':
            document.writeln("vowel<br>")
            break;
        default:
            document.writeln("consonant<br>")
            break;
    }
}

//## ANOTHER EXAMPLE ##
function testswitch2() {
    let char = "g"
    switch (char) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            document.writeln("vowel<br>")
            break;
        default:
            document.writeln("consonant<br>")
            break;
    }
}

//##  FOR LOOP  ##

function testloop3() {
    //loops
    //**UN COMMENT NECESSARY LOOPS **

    // for(let i=1;i<=10;i++)
    // {
    //     document.writeln("<h1>",i)
    // }


    //**100 to 1**
    // for(let i=100;i>=0;i--)
    // {
    //     document.writeln(`<h1> ${i} </h1>`);
    // }


    //**100 to 1 even**
    // for (let i = 100; i >= 0; i--) {
    //     if (i % 2 === 0) {
    //         document.writeln(`<h1> ${i} </h1>`);
    //     }
    // }


    // **ALL even no's  below 100 which is not a divisible of 4 and 5**
    // for (let i = 100; i >= 0; i--) {
    //     if (i % 2 === 0 && i % 4 != 0 && i % 5 != 0) {
    //         document.writeln(`<h1> ${i} </h1>`);
    //     }
    // }

    // **ALL  no's  below 100 which is not a divisible of 4 and 5**
    for (let i = 100; i >= 0; i--) {
        if (i % 5 === 0 || i % 4 === 0)
            continue // if a number entered the continue or if loop in this case it will fall back to the for loop itself
        document.writeln(`<h1> ${i} </h1>`);

    }

    //SUM OF N NUMBERS


    var num = Number(prompt("Enter the number ...................!"))
    let sum = 0
    for (let i = 0; i < navigator; i++) {
        sum = sum + i
    }
    document.writeln(`<h1> ${sum} </h1>`);
}

//##  WHILE LOOP  ##

function whileloop() {
    // let i = 1
    // while (i <= 10) {
    //     document.writeln(`<h1> ${i} </h1>`);
    //     i++
    // }

    //**SUM OF N NUMBERS**
    var num = Number(prompt("Enter the number ...................!"))
    let i = 0
    let sum = 0
    while (i <= num) {
        sum = sum + i
        i++
    }
    document.writeln(`<h1> ${sum} </h1>`);

}
//******NESTED LOOPS ******


function nestedloop() {
    for (let i = 10; i >= 5; i--) {
        for (let j = 1; j <= 3; j++) {
            document.writeln(`<h1> HELLO </h1>`);
        }
    }
}

//*****PATTERN PRINTING *****
function pattern() {
    //  for(let i=1;i<=5;i++)
    // {
    //     for(let j=1;j<=i;j++)
    //     {
    //         document.writeln("*");


    //     }
    //     document.writeln("<br>");
    // }

    //REVERSE
    // for(let i=5;i>=1;i--)
    // {
    //     for(let j=1;j<=i;j++)
    //     {
    //         document.writeln("*");


    //     }
    //     document.writeln("<br>");
    // }

}


// *****ARRAYS******

function arrays() {

    //   example
    let num = [1, 2, 3, 4, 5]
    let name = ['arun', 'r_']
    document.writeln(num[1], name[0]);


    //  example 2
    let mark = [33, 55, 44, 54, 23, 7, 55]
    document.writeln(mark[0])
    mark[0] = 57
    mark[10] = 77 // can add any elemet to any position
    document.writeln("mark after updating :", mark)
    //  INSERTION

    // mark[3]=77
    // document.writeln("mark after updating :",mark)

    // // DELETION

    // delete mark[0]
    // document.writeln("mark after updating :",mark)
    // // PUSH

    //  mark.push(99)
    //  document.writeln("mark after updating :",mark)

    //  pop
    //  mark.pop(77)
    //  document.writeln("mark after updating :",mark)

    // SHIFT
    mark.shift()
    document.writeln("mark after shifting :", mark)
}
function arrays2() {
    fee_collected = [4500, 42000, 3000, 3500, 2800]
    sum = 0
    len = fee_collected.length
    for (i = 0; i < len; i++) {
        sum = sum + fee_collected[i]

    }
    document.writeln("Total fee :", sum)
}



function arrays3() {
    fee_collected = [4500, 42000, 3000, 3500, 2800]
    for (fee of fee_collected) {
        console.log(fee)
    }
}

// ****************************************************************************************************************************************************************
// home
function even_array() {
    // let input= prompt("Enter Array Elements separated by space :")
    // let number =input.split(" ").map(Number)
    number = [6, 7, 4, 9, 2, 4, 1]
    let num = []
    len = number.length
    let count = 0;
    console.log(number);
    // even array
    for (let i = 0; i < len; i++) {
        if (number[i] % 2 === 0) {
            count++
            //    document.writeln(number[i])
        }

    }
    document.writeln("COUNT :", count, "<br>")

    // multiple of 2
    document.writeln("<br>MULTIPLIED BY 2:")
    for (let i = 0; i < len; i++) {
        num[i] = number[i] * 2
        document.writeln(num[i])

    }
    document.writeln("<br>")
    // smallest number

    //  o=num.sort((a,b)=> a-b);
    //  document.writeln("Smallest number :",num[0])


    //without in build function
    // let temp =num[0];
    // for(i of num)
    // {
    //     if(i<=temp)
    //     {
    //         temp=i;
    //     }
    // }
    // document.writeln("Smallest number :",temp)

    //2nd smallest 
    let temp = num[0]
    for (i of num) {
        if (i <= temp) {
            temp = i;
        }
    }

    num.pop()
    temp = num[0]
    document.writeln("2nd Smallest number :", temp)

}

function small() {
    // check the existence
    let input = prompt("Enter Array Elements separated by space :")
    let number = input.split(" ").map(Number)

    len = number.length
    let count = 0
    let num = 0
    let check = prompt("Enter number to check :")
    for (let i = 0; i < len; i++) {
        if (number[i] == check) {
            num = num + 1
        }
    }
    if (num === 0) {
        document.writeln("false")
    }
    else {
        document.writeln("true")
    }

    //TO DISPLAY NUMBER OF TIMES A NUMBER REPEATED
    document.writeln("<br>", num)
}
// ****************************************************************************************************************************************************************
// OBJECTS IN JS
// {key1:value1,key2:value2}
function obj() {
    let stud = { "name": "rahul", "mark": 67 }
    console.log(stud)
    console.log(typeof (stud));
    // access
    console.log(stud.name);
    // update
    stud.name = "Rahul MK"
    console.log("Name after updating :", stud.name);
    // add
    stud['grade'] = "A"
    console.log(stud.grade);
    // delete
    delete stud['mark']
    console.log("After deleting :", stud);
    // for loop
    for (let key in stud) {
        console.log("key :", key);
        console.log("Value :", stud[key]);
        // use subscript method for dynamic keys
    }
}
obj()
// #################_____FUNCTIONS_____###################
function test_fun() {
    function test() {
        document.writeln("hello.................................!")
    }
    test()

    function test1(name) {
        document.writeln("!", name)
    }
    test1("arun")
    // test1()
    function findpow(m, n) {
        let a = m ** n
        document.writeln("<br>power(m^n) :", a)
    }
    findpow(4, 3)

    function mult(num1, num2) {
        return num1 * num2
    }
    let res = mult(5, 6)
    document.writeln("<br>Result :", res)


    // FUNCTION AS EXPRESSION
    let demo = function (n) {
        console.log("working", n)
    }
    demo(1)
  

}
// test_fun()

// ######..............IMMEDIATELY INVOLKED FUNCTIONS....................................................
//   (function () {
//        console.log("working")
//     })()
let test4=()=>{
    console.log("ARROW FUN WORKs")
  }
  test4()
let findpow=(m,n)=>
{
    return m**n
}

document.writeln(findpow(3,2))

// HIGHER ORDER FUNCTION
let sum=(a,b)=>a+b
function abc()
{
    return "abc working"
}
let HO_Function=(test)=>
{
    document.writeln(test())
}

HO_Function(abc)