//7.slice()/substring - stringdan ma'lim qismini qirqib olish
console.log(text.slice(-6));
console.log(text.substring(6,12));

//8.replace() / replaceAll() - string tarkibidan ma'lim so'zni boshqa 1 so'z b-n almashtirish
console.log(text.replace('dolor','text'));
console.log(text.replaceAll('dolor','text'));

//9.split() - stringni bo'lakalarga bo'lish
console.log(text.split(''));

//10.charAt() / at() -  index bo'yicha harflarga ulanish
console.log(text.at(-1));
console.log(text.charAt(-1));
//11.repeat() - stringni takrorlash
console.log("hi".repeat(3));

//12.concat () - stringlarni bir biriga qo'shish u-n
let text1 = 'hello'
let text2 = 'world!'
console.log(text1.concat(text2));
