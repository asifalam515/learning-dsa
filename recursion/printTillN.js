// print n to 1
function printNumber(num){
    // bas case
    if(num==1){
        return
    }
    console.log(num);
    printNumber(--num)
}
printNumber(10)