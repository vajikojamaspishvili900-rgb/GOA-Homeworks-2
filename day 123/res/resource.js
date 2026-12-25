class New_Human {
    constructor(name, surname, age, email) {
        this.name = name;
        this.surname = surname;
        this.age = age;
        this.email = email;
    }

    greet() {
        console.log("Hello world!");
    }
}

const new_human_1 = new New_Human("John", "Wick", 45, "johnWick@gmail.ge");

const new_human_2 = new New_Human("John", "Wick", 45, "johnWick@gmail.ge");

class New_Main_Human extends New_Human {
    #user_id = "0110709040";
    #secret_password = "blabla1212";

    constructor(name, surname, age, email, fav_color, fav_food) {
        super(name, surname, age, email);
        this.fav_color = fav_color;
        this.fav_food = fav_food;
    }

    show_info() {
        return this.#user_id;
    }

    validate_password(password) {
        if (password === this.#secret_password) {
            console.log("Access Granted!");
        } else {
            console.log("Access Denied");
            return;
        }
    }

    greet() {
        super.greet();
    }

    static class_method() {
        console.log("Static Method!");
    }
}

const new_main_human_1 = new New_Main_Human(
    "Davit",
    "Shavidze",
    19,
    "datoemail@gmail.com",
    "blue",
    "shaurma",
);

console.log(new_main_human_1);

new_main_human_1.greet();
New_Main_Human.class_method();

console.log(new_main_human_1.show_info());
new_main_human_1.validate_password("blabla1212");
