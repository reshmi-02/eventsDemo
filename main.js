let head = document.getElementById('head')
function demo(e){
    console.log(e);
    
    console.log('hi');
    head.innerText='Js Events'
} 

let jseventbutton = document.getElementById('jsevent');

// jseventbutton.addEventListener('click',demo)
jseventbutton.addEventListener('click',(e)=>{
    console.log("It is a js event function");
    console.log(e);
    
})

let a=10,b=20;


// console.log("It is string interpolation , given number is "+a+"hi");
console.log(`it is string 
    interpolation statement ${b} `);
