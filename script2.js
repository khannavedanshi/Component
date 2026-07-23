

let mul=document.querySelector('.mul')

let  div=document.querySelector('.div')

let  t=document.querySelector('h1')



let result=1;

mul.addEventListener('click',()=>{
    result*=2;
    t.textContent=`Result::${result}`
})


div.addEventListener('click',()=>{
     result/=2;
    t.textContent=`Result::${result}`
})