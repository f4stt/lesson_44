'use strict'

document.addEventListener('click', documentActions)

function documentActions(e) {
	const targetElement = e.target

	if (targetElement.closest('.icon-menu')) {
		document.documentElement.toggleAttribute('data-menu-open')
	}

}

// let someNum = 6
// let someVar = someNum % 2
// if (someVar === 1) {
// 	console.log(`${someNum} непарне`)
// } else {
// 	console.log(`${someNum} парне`);

// }

const header = document.querySelector('.header');

// Слухаємо подію scroll
window.addEventListener('scroll', () => {
	if (window.scrollY > 0) {
		header.classList.add('header--scroll-state');
	} else {
		header.classList.remove('header--scroll-state');
	}
});



// let someStr = "Hello World 2024";
// console.log(`К-сть символів: ${someStr.length}`);

// for (let i = 0; i < someStr.length; i++) {
// 	console.log(someStr[i]);
// }


let someVar = 10 < 5 ? 'ce pravda' : 'ce xyita'
console.log(someVar);
let someVarVar
if (10 < 5) {
	someVarVar = 'pravda'

} else {
	someVarVar = 'xyita'
}

console.log(someVarVar);




let someArr = [10, 'serg', 20, 30, 50, 'krkr'];
// console.log(someArr);
// console.log(someArr.length);
// console.log(someArr[1]);
// console.log(Array.isArray(someArr));

someArr.forEach((item) => {
	console.log(item);
})


someArr.push('xyu')
console.log(someArr);


console.log(someArr.includes('xyu'));
const numOne = 10;
const numTwo = 20;
function calcSum(a = 0, b = 0) {
	console.log(a + b);
}

calcSum(numOne, numOne)


// function userName(text) {
// 	console.log(text);
// }

let userName = (text) => console.log(text);


userName('xsd')

// let someFunc

// if (10 > 5) {
// 	someFunc = () => console.log('123');
// }

// someFunc()
let varOne = 10;
let varTwo = 10;
if (varOne > varTwo) {
	let result = varOne + varTwo
	console.log(result);
} else if (varOne === varTwo) {
	console.log(`varOne = ${varOne}`);

} else {
	console.log('else');

}


let age = 15;
let beverAge = (age >= 21) ? 'berr' : 'jiuce';
console.log(beverAge);

let someVarTwo = age > 5 ? '15 menshe 5' : '10 bolshe 5'

console.log(someVarTwo);

if (10 > 5) {
	let someVar = "10 більше 5";
} else {
	let someVar = "10 меньше 5";
}

let someStr = 'Hello World';
console.log(`Kolishestvo simvoliv ${someStr.length}`);
for (let i = 0; i < someStr.length; ++i) {
	console.log(someStr[i]);
}


let someArray = [10, "Жека", true];
console.log(typeof someArray);
console.log(someArray.length);

let usersNames = ["Вася", "Петро", "Ілдика"];
console.log(usersNames);
console.log(usersNames[1]);

for (let i = 0; i < usersNames.length; ++i) {
	console.log(usersNames[i]);
}

usersNames.forEach((userName, index) => {
	console.log(index);
	console.log(userName);
})