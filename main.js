'use strict'
//                                    No_1

// let products = [
//   {
//     id: 6,
//     name: "Smarthpone",
//     price: 12000,
//     rating: 4.5,
//     discount: 20,
//   },
//   {
//     id: 2,
//     name: "Acer",
//     price: 10000,
//     rating: 4.3,
//     discount: 10,
//   },
//   {
//     id: 1,
//     name: "Mac book",
//     price: 17000,
//     rating: 4.7,
//     discount: 40,
//   },
//   {
//     id: 4,
//     name: "HP",
//     price: 21000,
//     rating: 4.1,
//     discount: 30,
//   },
//   {
//     id: 5,
//     name: "Dell",
//     price: 35000,
//     rating: 4.9,
//     discount: 30,
//   },
// ];

// products.sort((a, b) => b.rating - a.rating)
// const topRating = products[0]

// console.log(topRating);


//                                    No_2


// function findProductId(id) {
//   for (const value of products) {
//     if(id == value['id']) {
//       return value
//     }
//   }
//   return `Bu id mavjud emas`
// }

// console.log(findProductId(6));



//                                    No_3


// function numbers(arr) {
//   return arr.reduce((acc, cur) => {
//     return acc.includes(cur) ? acc : [...acc, cur]
//   }, [])
// }

// console.log(numbers([1,1,1,2,2,3,4,4]));


//                                    No_4

// const arr = [

//   { name: "Abdulaziz", age: 33 },

//   { name: "Erkin", age: 22 },

//   { name: "Temur", age: 34 },

//   { name: "Sardor", age: 20 },
// ];

// for(const value of arr) {
//   if(value['age'] >= 25) {
//     value.isMarried = true
//   } else {
//     value.isMarried = false
//   }
// }

// console.log(arr);


//                                    No_5


// const books = [
//   {
//     title: "Halqa",
//     author: "Akrom Malik",
//     alreadyRead: false,
//   },
//   {
//     title: "Dunyo ishlari",
//     author: "O'tkir Hoshimov",
//     alreadyRead: true,
//   },
//   {
//     title: "Vaqtning qadri",
//     author: "Abdulfattoh Abu G'udda",
//     alreadyRead: false,
//   },
// ]

// for (const value of books) {
//   if(true == value['alreadyRead']) {
//     console.log(`${value['author']}ning "${value['title']}" kitobi o'qilgan`);
//   } else {
//     console.log(`${value['author']}ning "${value['title']}" kitobi o'qilmagan`);
//   }
// }

//                                    No_6

// const toriJovobla = { 1: "B", 2: "A", 3: "C", 4: "D", 5: "B", 6: "C", 7: "A", 8: 'D', 9: "A", 10: "B" };
// const abdulazizJovoblari = { 1: "A", 2: "A", 3: "D", 4: "D", 5: "B", 6: "C", 7: "B", 8: "C", 9: "A", 10: "C" };

// let togri = 0
// let xato = 0

// for(let i = 1; i <= 10; i++) {
//   if(abdulazizJovoblari[i] === toriJovobla[i]) {
//     togri++
//   } else {
//     xato++
//   }
// }

// console.log(`${togri} ta to'g'ri ${xato} ta xato`);

//                                    No_7


// function getCharCount(str, char) {
//   let newArr = str.split("")
//   let count = 0
//   for(const value of newArr) {
//     if(value == char || value == char.toUpperCase()) {
//       count++
//     }
//   }
//   return count
// }

// console.log(getCharCount("Abdulaziz Programmer", "a"));


//                                    No_8

// function Product(name, company, price, discount) {
//   this.name = name
//   this.company = company
//   this.price = price
//   this.discount = discount

// }

// Product.prototype.getInfo = function(){
//   if(this.discount) {
//     console.log(`${p1.company} kompaniyasi tomonidan ishlab chiqarilgan ${p1.name} ning asl narxi ${p1.price}$. Aksiyadagi narxi esa ${p1.price * p1.discount / 100}.`)
//   } else {
//     console.log(`${p2.company} kompaniyasi tomonidan ishlab chiqarilgan ${p2.name} ning asl narxi ${p2.price}$. Aksiya mavjud emas!`)
//   }
// }


// let p1 = new Product("Iphone 15", "Apple", 1500, 20);
// let p2 = new Product("S22", "Samsung", 1200);
// p1.getInfo()
// p2.getInfo()


//                                    No_9


// function Employe(name, salary, workName) {
//   this.name = name
//   this.salary = salary
//   this.workName = workName
  
// }


//                                    No_10


// const products = [
//   { id: 1, name: 'Bike', price: 100 },
//   { id: 2, name: 'TV', price: 400 },
//   { id: 3, name: 'Album', price: 800 },
//   { id: 4, name: 'Book', price: 600 },
//   { id: 5, name: 'Phone', price: 500 },
//   { id: 6, name: 'Computer', price: 1000 },
//   { id: 7, name: 'Skate', price: 300 },
//   { id: 8, name: 'Keyboard', price: 200 },
//   { id: 9, name: 'Bottle', price: 700 },
// ];

// function getTopProducts(products, n) {
//   products.sort((a, b) => b.price - a.price)
//   let top4 = []
//   for(let i = 0; i < n; i++) {
//     top4.push(products[i])
//   }
//   return top4
// }

// console.log(getTopProducts(products, 5));
