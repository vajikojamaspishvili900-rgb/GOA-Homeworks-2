// 1) შექმენი კლასი Car, რომელსაც ექნება brand და speed, ხოლო მეთოდი drive() დაბეჭდავს: "მანქანა [brand] მოძრაობს [speed] კმ/სთ სიჩქარით".
// 2) შექმენი კლასი Rectangle, რომელსაც ექნება width და height, ხოლო მეთოდი getArea() დააბრუნებს ფართობს (width * height).
// 3) შექმენი კლასი Student, რომელსაც ექნება name და score, ხოლო მეთოდი hasPassed() დააბრუნებს true-ს, თუ ქულა 50-ზე მეტია, ან false-ს, თუ ნაკლებია.
// 4) შექმენი კლასი PiggyBank, რომელსაც ექნება balance (საწყისი მნიშვნელობა: 0), ხოლო მეთოდი deposit(amount) დაამატებს თანხას ბალანსზე.
// 5) წაიკითხეთ მოცემული დოკუმენტაციის მხოლოდ 1 თავი. 
// https://javascript.info/classes



// 1

class Car {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }

    drive() {
        console.log(`მანქანა ${this.brand} მოძრაობს ${this.speed} კმ/სთ სიჩქარით`);
    }

}

// 2

class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }
    
}

// 3
class Student {
    constructor(name, score) {
        this.name = name;
        this.score = score;
    }

    hasPassed() {
        return this.score > 50;
    }
}

// 4
class PiggyBank {
    constructor() {
        this.balance = 0;
    }

    deposit(amount) {
        this.balance += amount;
    }

    getBalance() {
        return this.balance;
    }
}



// TEST

// 1
const myCar = new Car("Toyota", 120);
myCar.drive();

// 2
const myRectangle = new Rectangle(5, 10);
console.log(myRectangle.getArea());

// 3
const student1 = new Student("Dex", 75);
console.log(student1.hasPassed()); // true

const student2 = new Student("Jane", 45);
console.log(student2.hasPassed()); // false

// 4
const myPiggyBank = new PiggyBank();
myPiggyBank.deposit(100);
console.log(myPiggyBank.getBalance()); // 100

