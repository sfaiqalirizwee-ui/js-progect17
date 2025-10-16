


// var subjectLength = +prompt("Enter Subject Length")

// if (isNaN(subjectLength) || subjectLength == "") {
//     alert("Please enter only number")

// }
// else if (subjectLength < 0) {
//     alert("Enter Correct number")

// }
// else {
//     var subjectNames = []
//     var subjectMarks =[]
//     var totalMarks = 50*subjectLength
//     var obtaineMarks =0
//     for (var i = 0; i < subjectLength; i++) {
//         var subName = prompt("Enter Subject Name for "+ i)  
//         if(!isNaN(subName)){
//             alert("please enter only subject name")
//             i -= 1  
//         }
//         else{
//             subjectNames.push(subName)
//         }
//     }

//     for (var j = 0; j < subjectNames.length; j++) {
//         var subMarks = +prompt("Enter Marks of " + subjectNames[j]  + " is  : ")  
//         if(isNaN(subMarks) || subMarks<0 || subMarks>50 ){
//             alert("please enter only subject name")
//             j -= 1  
//         }
//         else{
//             subjectMarks.push(subMarks)
//         }
//     }

//     for(var k=0;k<subjectMarks.length;k++){
//         obtaineMarks += Number(subjectMarks[k])
//     }

//     for(var l=0;l<subjectMarks.length;l++){
//         document.writeln("<div><h1>Marks of "+subjectNames[l] + " is  : " , subjectMarks[l] +"</h1>")

//     }

//     var precentage = obtaineMarks/totalMarks*50
//     document.writeln("<h1>Total marks "+ totalMarks + "</h1>")
//     document.writeln("<h1>Obtainer marks "+ obtaineMarks + "</h1>")
//     document.writeln("<h1>precentage  "+ precentage + "</h1></div>")


// }

// *
// **
// ***
// ****
// *****

// dry run

// i   i<5     j   j<=i    j++          star
// 0    true   0   1<=0     0+1=>1             *
// 1   true    0   2<=1                         **       
// 2   true    1   3<=2                         ***
// 3   true    3   3<=3                         ****
//        *
//       ***
//     ******
//    ********                 


// for (var i = 0; i < 5; i++) {
//     for (var k = 5; k > i; k--) {
//         document.writeln("&nbsp;")

//     }
//     for (var j = 0; j <= i; j++) {
//         document.writeln(j)
//     }
//     document.writeln("<br/>")
// }
   
// for (var i = 5; i >= 0; i--) {
//     for (k = 5; k > i; k--) {
//         document.writeln("&nbsp;")
//     }


//     for (var j = 0; j <= i; j++) {
//         document.writeln(j)
//     }
//     document.writeln("<br/>")
// }

// // data type
// // premitive : store single value =>string,boolean,number
// // non pretimivite: multiply data store: array,object,map,set

// // js => interpreter,compiler=>translator=>v8 engine

// // static
// // dynamic:dom

// // variable
// // var,let ,const

// // global scope
// // function
// // block scope{}

// // alert(),prompt=>predefined function 

// console=>class
// log=>method

// console.log()=>method
// array.length=>property

// if=>keyword,else,else if 
// for

// nested if 

// marksheet
// loop=> SUBJECT => 3
// 5 INPUT 
// MATH,ENG,URDU,SCIENCE,COMPUTER
// NAME => 123=> 
// MARKS=> 100

// NAME
// ROLL NO

// // OBT
// // PRECENTAGE 
// // 300

// // domcument.writeln()

// var eng = prompt("enter your english marks")
// var urdu = prompt("enter your urdu marks")
// var math = prompt("enter your math marks")
// var physics = prompt("enter your physics marks")
// var chmistry = prompt("enter your chmistry marks")
// var obtaineMarks =  eng+urdu+math+physics+chmistry;
// var precentage = obtaineMarks /totalMarks*100;
// var totalMarks = 500;
// console.log(precentage)

// switch (true) {
//     case precentage > 80:
//         console.log("congratulation A1 grade");
        
//         break;

//         case precentage > 70 || 80 :

   
// }



// switch (true) {
//     case eng <0 >100:
//         break;

//     case urdu <0 >100:
//         break;

//     case math <0 >100:
//     break;

//     case physics <0 >100:
//     break;

//     case chmistry <0 >100:
//     break;



//     default:
//         obtaineMarks=eng+urdu+math+physics+chmistry;

//         break;
// }

// console.log(precentage === obtaineMarks / totalMarks % 100);




               