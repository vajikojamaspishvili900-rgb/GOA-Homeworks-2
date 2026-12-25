// 1) შექმენი კლასი MathTools რომელსაც ექნება 6 სტატიკური მეთოდი: squareRoot (ფესვი), power (ხარისხი), add (მიმატება), subtract (გამოკლება), multiply (გამრავლება), divide (გაყოფა). თითოეულს უნდა გადაეცეს რიცხვი / რიცხვები და დააბრუნოს მათი სახელის შესაბამისი ოპერაციის შედეგი გადაცემულ რიცხვებს შორის.

// გააკეთეთ ასევე ამავე კლასში ერთი private კუთვნილება secret, რომელშიც მნიშვნელობად შეინახავთ "secretpass" და მეთოდი, რომელიც მიღეებს მომხმარებლის პაროლს და შეადარებს ამ წინასწარ განსაზღვრულ პაროლს. თუ ისინი დაემთხვევა მომხმარებელი შეუშვით სისტემაში, თუ არა არ შეუშვათ



// 1)

class MathTools {
    static squareRoot(num) {
        return Math.sqrt(num);
    }

    static power(base, exponent) {
        return Math.pow(base, exponent);
    }

    static add(...numbers) {
        return numbers.reduce((acc, curr) => acc + curr, 0);
    }

    static subtract(...numbers) {
        return numbers.reduce((acc, curr) => acc - curr);
    }

    static multiply(...numbers) {
        return numbers.reduce((acc, curr) => acc * curr, 1);
    }

    static divide(...numbers) {
        return numbers.reduce((acc, curr) => acc / curr);
    }

    #secret = "secretpass";

    checkPassword(password) {
        if (password === this.#secret) {
            return "Access granted!";
        } else {
            return "Access denied!";
        }
    }

}

// ტესტ
console.log(MathTools.squareRoot(16)); // 4
console.log(MathTools.power(2, 3)); // 8
console.log(MathTools.add(1, 2, 3)); // 6
console.log(MathTools.subtract(10, 5, 2)); // 3
console.log(MathTools.multiply(2, 3, 4)); // 24
console.log(MathTools.divide(20, 2, 2)); // 5
console.log(MathTools.checkPassword("secretpass")); // "Access granted!"
console.log(MathTools.checkPassword("wrongpass")); // "Access denied!"

