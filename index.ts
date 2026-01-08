import { question } from "readline-sync";

function main():void 
{
    const firstStr: string = question("enter first number:\n");
    const operator: string = question("Enter opertaor:\n");
     const secondStr: string = question("enter second number:\n");

     const validInput:boolean=isNumber(firstStr) && isOperator(operator) && isNumber(secondStr);

     console.log(validInput);

     if(validInput){
        const firstNum:number=parseInt(firstStr);
        const secondNum:number=parseInt(secondStr);
        const result=calculate(firstNum,operator,secondNum);
        console.log(result);
     }
     else
     {
        console.log("\nInvalid input");
        main()
     }

}

type operator= '+' | '-' | '/' | '*' ;

function calculate(firstNum:number,operator:string,secondNum:number){
    switch(operator){
        case '+':
            return firstNum + secondNum;
        case '-':
            return firstNum - secondNum;
        case '/':
            return firstNum / secondNum;
        case '*':
            return firstNum * secondNum;
        
    }

}

function isOperator(operator:string):boolean
{
    switch(operator){
        case'+':
        case'-':
        case'*':
        case'/':
            return true;
        default:
            return false;
    }
}

function isNumber(str:string):boolean
{
    const maybenum=parseInt(str);
    const isNum:boolean= !isNaN(maybenum);
    return isNum;
}

main();