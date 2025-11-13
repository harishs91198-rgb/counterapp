// // document.getElementById("count-el").innerText = 10;
// // let count = 10;
// // console.log(count);
// let myAge = 27;
// console.log(myAge)
// let countEl = document.getElementById("count-el");

let count = 0;
// console.log(countEl)

function increment() {
    count = count + 1;
    console.log(count);
    document.getElementById("count-el").innerText = count;
}



function save() {
    let countStr = count + "  - "
    console.log(count);
    document.getElementById("save-el").textContent += countStr;
    count = 0;
    document.getElementById("count-el").innerText = count;

    
}
// welcomeText();

