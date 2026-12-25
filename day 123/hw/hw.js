// 1) შექმენი კლასი Animal, რომელსაც ექნება name კუთვნილება და მეთოდი makeSound(). შემდეგ შექმენი კლასი Dog, რომელიც მემკვიდრეობით მიიღებს (extends) Animal-ს. Dog-ს უნდა ჰქონდეს დამატებითი თვისება breed და მემკვიდრეობით მიღებული makeSound() მეთოდი.

// 2) შექმენი კლასი MathUtils. დაუმატე მას სტატიკური (static) მეთოდი calculateArea(radius), რომელიც დაითვლის წრის ფართობს ($\pi * r^2$). გამოიძახე ეს მეთოდი კლასის ინსტანციის (ობიექტის) შექმნის გარეშე (მაგ: MathUtils.calculateArea(5)).

// 3) შექმენი კლასი Employee, რომელსაც ექნება name და salary. შექმენი კლასი Manager, რომელიც მემკვიდრეობით მიიღებს Employee-ს და დაემატება ახალი თვისება department. Manager-ის კონსტრუქტორში აუცილებლად გამოიყენე super(), რათა გამოიძახო მშობელი კლასის კონსტრუქტორი.

// 4) შექმენი კლასი User, რომელსაც ექნება username და score. დაუმატე სტატიკური მეთოდი getWinner(user1, user2), რომელიც პარამეტრად მიიღებს User კლასის ორ ობიექტს, შეადარებს მათ ქულებს და დააბრუნებს იმ მომხმარებლის სახელს, რომელსაც მეტი ქულა აქვს.

// 5) წაიკითხეთ მოცემული დოკუმენტაცია:
// ### https://javascript.info/classes



// 1)

class Animal {
    constructor(name) {
        this.name = name;
    }

    makeSound() {
        console.log(`${this.name} makes a sound.`);
    }

    // chemit
    getBreed() {
        console.log(`${this.name} is a "${this.breed}".`);
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
}


// test
const myDog1 = new Dog("Dexter", "Qartuli Nagazi");
myDog1.makeSound();
myDog1.getBreed();



// 2)

class MathUtils {
    static calculateArea(radius) {
        return Math.PI * radius * radius;
    }
}

// test
console.log(MathUtils.calculateArea(68));



// 3)

class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
}

class Manager extends Employee {
    constructor(name, salary, department) {
        super(name, salary);
        this.department = department;
    }
}

// test
const manager1 = new Manager("Harrison Morgan", 4265, "Sales");
console.log(manager1.name); // Harrison Morgan
console.log(manager1.salary); // 4265
console.log(manager1.department); // Sales



// 4)

class User {
    constructor(username, score) {
        this.username = username;
        this.score = score;
    }

    static getWinner(user1, user2) {
        if (user1.score > user2.score) {
            return user1.username;
        } else {
            return user2.username;
        }
    }
}

// test
const user1 = new User("Sam Willson", 35);
const user2 = new User("Steve Rogers", 140);
console.log(User.getWinner(user1, user2)); // Steve Rogers

