function getNumber(num){
    var result = document.getElementById("result");
    result.value += num;
}


function clearResult() {
    var result = document.getElementById("result");
    result.value = "" 
}


function getResult() {
    var result = document.getElementById("result");
    result.value = eval(result.value);
}
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (!isNaN(key)) getNumber(key);
    if (key === '+') getNumber('+');
    if (key === '-') getNumber('-');
    if (key === '*') getNumber('*');
    if (key === '/') getNumber('/');
    if (key === 'Enter') getResult();
    if (key === 'Escape') clearResult();
});