// OOP --> Object Oriented Programming

class Human {
  constructor (name, surname, age, eyes_color, hair_color) {
     this.name = name
     this.surname = surname
     this.age = age
     this.eyes_color = eyes_color
     this.hair_color = hair_color
  }

  get user_full_name() {
    return this.name[0] + "." + this.surname
  }

  get users_eyes() {
    return "This user has " + this.eyes_color + " eyes."
  }

  set update_name(new_name) {
    if (new_name.trim().length < 4) {
      console.log("Error! Name must be 4 or more charachters")
      return;
    } else {
      this.name = new_name
    }
  }
}

class Human_2 extends Human {
  constructor(name, surname, age, eyes_color, hair_color, fav_color, fav_car) {
    super(name, surname, age, eyes_color, hair_color)
    this.fav_color = fav_color
    this.fav_car = fav_car
  }
}

const human_1 = new Human("Davit", "Shavidze", 17, 'Blue', 'brown')

const human_2 = new Human("Nikoloz", "Jeladze", 13, "blue", "brown")

console.log(human_1.user_full_name)

console.log(human_2.user_full_name)

console.log(human_1)

human_1.update_name = 'Lee'

console.log(human_1.users_eyes)

console.log(human_1)