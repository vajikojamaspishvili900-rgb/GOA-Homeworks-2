// 1) შეიქმენი JavaScript-ის კლასი სახელად Book, კონსტრუქტორი უნდა იღებდეს 3 პარამეტრს: title, author, pages. 
// მეთოდები: 
// getInfo() --> აბრუნებს ტექსტს ფორმატით: "წიგნი '[title]', ავტორი: [author], გვერდები: [pages]". 
// isLong() --> აბრუნებს true-ს, თუ გვერდების რაოდენობა მეტია 300-ზე, და false-ს, თუ ნაკლებია ან ტოლი.
// updatePages() --> იღებს ახალ პარამეტრს რიცხვის სახით, აბრუნებს წიგნის განახლებული გვერდების რაოდენობას.


class Book {
    constructor(title, author, pages) {
        this.title = title
        this.author = author
        this.pages = pages
    }

    get Info() {
        return `წიგნი '${this.title}', ავტორი: ${this.author}, გვერდები: ${this.pages}`
    }

    get isLong() {
        return this.pages > 300
    }

    set updatePages(newPages) {
        this.pages = newPages
    }
}

const myBook = new Book("Tom Sawyer", "Mark Twain", 250);

console.log(myBook.Info)
console.log(myBook.isLong)
myBook.updatePages = 450
console.log(myBook.Info)
console.log(myBook.isLong)


