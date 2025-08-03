/** Problem 06 :  (Current Salary )  */
var experience = 3;
var startingSalary = 15000;
//write your code here 

var current_salary=startingSalary 
for(var i=1;i <=experience;i++){
    current_salary=current_salary*((100+5)/100)
} 
console.log(current_salary.toFixed(2));