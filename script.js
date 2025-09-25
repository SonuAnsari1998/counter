// let c=0;
// function increment(){
//     const num=document.querySelector('#count')
//     c++;
//     console.log(c)
//     num.textContent=`${c}`
// }
// function decrement(){
//     const num=document.querySelector('#count')
//     c--;
//     console.log(c)
//     num.textContent=`${c}`
// }

let c = 0;

function increment() {
    let num = document.querySelector('#count');
    if(c>=0 && c<=99){
        c++;
    num.textContent = `${c}`;
    num.style.color="REd";
    }else{
        alert("Not Enter greter than 100")
    }
    
}
function decrement() {
    let num = document.querySelector('#count');
    if(c>0){
        c--;
    num.textContent = `${c}`;
    num.style.color="white";
    }else{
        alert("Nagative are not allowed")
    }
    
}
function reset() {
    c = 0;
    let num = document.querySelector('#count');
    num.textContent = `${c}`;
}

