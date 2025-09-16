const boxBtn1 = document.querySelector('#btn1');
const boxBtn2 = document.querySelector('#btn2');
const boxBtn3 = document.querySelector('#btn3');

// Anonymous Arrow function
boxBtn1.addEventListener('click', () => {
	console.log('You are using an Anonymous Arrow function');
	alert('You, my friend, just clicked Btn 1');
});

/* using a seperate function declaration and passing it by reference */
function myScript() {
	console.log('You are using a separate function passed by reference');
	alert('You, my friend, just clicked  Btn 2');
}

boxBtn2.addEventListener('click', myScript);

/* using a function expression */
boxBtn3.addEventListener('click', function () {
	console.log('You are using a function expression');
	alert('You, my friend, just clicked  Btn 3');
});

// clicking
// submitting - forms
// keyup
// keydown

/**
 * callback function - this is a function that is 
used as an argument to another function
 *  Anonymous Function - function that doesnt have a name
 * */
