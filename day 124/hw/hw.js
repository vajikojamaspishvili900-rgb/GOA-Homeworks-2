// 1) შექმენი კლასი Vehicle, რომელსაც ექნება brand და year კუთვნილებები, ასევე მეთოდი startEngine(). შემდეგ შექმენი კლასი Car, რომელიც მემკვიდრეობით მიიღებს (extends) Vehicle-ს. Car-ს უნდა ჰქონდეს დამატებითი თვისება fuelType და გადატვირთული მეთოდი startEngine(), რომელიც ბრენდთან ერთად საწვავის ტიპსაც დაბეჭდავს.

// 2) შექმენი კლასი TemperatureConverter. დაუმატე მას სტატიკური (static) მეთოდი celsiusToFahrenheit(celsius), რომელიც გადაიყვანს ცელსიუსს ფარენჰეიტში ფორმულით $(C \times 1.8) + 32$. გამოიძახე ეს მეთოდი კლასის ინსტანციის (ობიექტის) შექმნის გარეშე

// 3) შექმენი კლასი Account, რომელსაც ექნება owner და balance. შექმენი კლასი SavingsAccount, რომელიც მემკვიდრეობით მიიღებს Account-ს და დაემატება ახალი თვისება interestRate. SavingsAccount-ის კონსტრუქტორში აუცილებლად გამოიყენე super(), რათა გამოიძახო მშობელი კლასის კონსტრუქტორი.

// 4) შექმენი კლასი Product, რომელსაც ექნება title და price. დაუმატე სტატიკური მეთოდი getCheaper(product1, product2), რომელიც პარამეტრად მიიღებს Product კლასის ორ ობიექტს, შეადარებს მათ ფასებს და დააბრუნებს იმ პროდუქტის დასახელებას, რომელიც უფრო იაფია.

// 5) შექმენი კლასი Shape, რომელსაც ექნება color კუთვნილება და მეთოდი describe(). შემდეგ შექმენი კლასი Rectangle, რომელიც მემკვიდრეობით მიიღებს Shape-ს, super()-ის დახმარებით მიიღებს ფერს და დაიმატებს width და height თვისებებს. დაუმატე Rectangle-ს მეთოდი getArea(), რომელიც დაითვლის მართკუთხედის ფართობს.



// 1)

class Vehicle {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    startEngine() {
        console.log(`${this.brand} engine started.`);
    }

}

class Car extends Vehicle {
    constructor(brand, year, fuelType) {
        super(brand, year);
        this.fuelType = fuelType;
    }

    startEngine() {
        console.log(`${this.brand} engine started with ${this.fuelType}.`);
    }

    fuelType() {
        return this.fuelType;
    }
}

// 2)

class TemperatureConverter {
    static celsiusToFahrenheit(celsius) {
        return (celsius * 1.8) + 32;
    }
}

// 3)

class Account {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }

}

class SavingsAccount extends Account {
    constructor(owner, balance, interestRate) {
        super(owner, balance);
        this.interestRate = interestRate;
    }
}

// 4)

class Product {
    constructor(title, price) {
        this.title = title;
        this.price = price;
    }

    static getCheaper(product1, product2) {
        if (product1.price < product2.price) {
            return product1.title;
        } else if (product2.price < product1.price) {
            return product2.title;
        } else {
            return "Both products have the same price.";
        }
    }
}

// 5)

class Shape {
    constructor(color) {
        this.color = color;
    }

    describe() {
        console.log(`This shape is ${this.color}.`);
    }

}

class Rectangle extends Shape {
    constructor(color, width, height) {
        super(color);
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }
}


