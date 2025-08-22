const number = document.getElementById('number')
const decrement = document.getElementById('decrement')
const increment = document.getElementById('increment')
const incValue = document.getElementById('incValue')
const decValue = document.getElementById('decValue')
let count = 0

decrement.addEventListener('click',()=>{
    count -= 1
    number.innerText = count
    decValue.innerHTML = count
    
})
increment.addEventListener('click',()=>{
    count += 1
    number.innerText = count
    incValue.innerHTML = count
})
document.getElementById('reset').addEventListener('click',()=>{
    number.innerHTML = "0"
    incValue.innerHTML = "0"
    decValue.innerHTML = "0"
})
// incValue.innerHTML = number.value
// decValue.innerHTML = number.value
