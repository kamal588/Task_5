document.getElementById('btn1').addEventListener('click',function(){
    console.log('Button Clicked')
})



setTimeout(function() {
    alert('Welcome')
}, 2000)


setInterval(function() {
    console.log('Hello')
}, 1000)


document.getElementById('blue').addEventListener('click',function(){
   document.body.style.backgroundColor='blue' ;
})

document.getElementById('yellow').addEventListener('click',function(){
   document.body.style.backgroundColor='yellow' ;
})

document.getElementById('red').addEventListener('click',function(){
   document.body.style.backgroundColor='red' ;
})