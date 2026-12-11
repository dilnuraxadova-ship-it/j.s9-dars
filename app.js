// 40-masala
function uzunlik(str) {
  if (str === "") return 0;
  return 1 + uzunlik(str.slice(1));
}
console.log("40:", uzunlik("Salom"));

// 41-masala
function bolinadi(x, y) {
  return x % y === 0;
}
console.log("41:", bolinadi(10, 2));

// 42-masala
function songaAylantir(str) {
  return Number(str);
}
console.log("42:", songaAylantir("123"));

// 43-masala
function yuza(a, b) {
  if (a <= 0 || b <= 0) return -1;
  return a * b;
}
console.log("43:", yuza(5, 4));

// 44-masala
function ismFamiliya(ism, familiya) {
  return `${familiya}, ${ism}`;
}
console.log("44:", ismFamiliya("Ali", "Valiyev"));

// 45-masala
function kun(holat) {
  return holat ? "sad days" : "it's a good day";
}
console.log("45:", kun(true));

// 46-masala
function tushir(arr, son) {
  return arr.slice(son);
}
console.log("46:", tushir([1, 2, 3, 4, 5], 2));

// 47-masala
function ovoz(upvotes, downvotes) {
  return upvotes - downvotes;
}
console.log("47:", ovoz(10, 3));

// 48-masala
function manfiy(son) {
  return -Math.abs(son);
}
console.log("48:", manfiy(8));

// 49-masala
function teskarisi(arr) {
  let yangi = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    yangi.push(arr[i]);
  }
  return yangi;
}
console.log("49:", teskarisi([1, 2, 3, 4]));

// 50-masala
function ruxsat(yosh, otaOna) {
  return yosh >= 15 || otaOna === true;
}
console.log("50:", ruxsat(16, false));

// 51-masala
function bittagaOshir(arr) {
  return arr.map((son) => son + 1);
}
console.log("51:", bittagaOshir([1, 2, 3]));

// 52-masala
function ismniChiqar(ism, familiya) {
  return `${ism} ${familiya}`;
}
console.log("52:", ismniChiqar("Donyor", "Olimov"));

// 53-masala
function bahola(holat) {
  return holat ? "yaxshi" : "yaxshi emas";
}
console.log("53:", bahola(true));

// 54-masala
function juftUzunlik(str) {
  return str.length % 2 === 0;
}
console.log("54:", juftUzunlik("Salom"));

// 55-masala
function daraja(x, y) {
  return x ** y;
}
console.log("55:", daraja(2, 3));

// 56-masala
function oxirgi(arr) {
  return arr[arr.length - 1];
}
console.log("56:", oxirgi([1, 2, 3, 4]));

// 57-masala
function kabisa(yil) {
  return yil % 400 === 0 || (yil % 4 === 0 && yil % 100 !== 0);
}
console.log("57:", kabisa(2024));

// 58-masala
function birinchiniOchir(arr) {
  return arr.slice(1);
}
console.log("58:", birinchiniOchir([1, 2, 3, 4]));

// 59-masala
function teskarisiBoolean(holat) {
  return !holat;
}
console.log("59:", teskarisiBoolean(true));

// 60-masala
function juftToq(son) {
  return son % 2 === 0 ? "juft" : "toq";
}
console.log("60:", juftToq(7));

// 61-masala
function qutilar(n) {
  return n * n;
}
console.log("61:", qutilar(4));

// 62-masala
function birlashtir(arr) {
  return arr.join("");
}
console.log("62:", birlashtir(["Salom", " ", "dunyo"]));

// 63-masala
function qosh(arr1, arr2) {
  return arr1.concat(arr2);
}
console.log("63:", qosh([1, 2], [3, 4]));

// 64-masala
function indeks(arr, qiymat) {
  return arr.indexOf(qiymat);
}
console.log("64:", indeks(["olma", "anor", "uzum"], "anor"));

// 65-masala
function element(arr, index) {
  return arr[Math.floor(index)];
}
console.log("65:", element(["a", "b", "c"], 1));

// 66-masala
function yigindi(arr) {
  return arr.reduce((sum, son) => sum + son, 0);
}
console.log("66:", yigindi([1, 2, 3, 4]));

// 67-masala
function raqam(soz) {
  let sonlar = {
    nol: 0,
    bir: 1,
    ikki: 2,
    uch: 3,
    tort: 4,
    besh: 5,
    olti: 6,
    yetti: 7,
    sakkiz: 8,
    toqqiz: 9,
  };
  return sonlar[soz.toLowerCase()];
}
console.log("67:", raqam("uch"));

// 68-masala
function bor(arr, qiymat) {
  return arr.includes(qiymat);
}
console.log("68:", bor([1, 2, 3], 2));

// 69-masala
function matngaAylantir(arr) {
  return arr.map(String);
}
console.log("69:", matngaAylantir([1, 2, 3]));

// 70-masala
function kubik(n) {
  return 6 * n * n;
}
console.log("70:", kubik(3));
