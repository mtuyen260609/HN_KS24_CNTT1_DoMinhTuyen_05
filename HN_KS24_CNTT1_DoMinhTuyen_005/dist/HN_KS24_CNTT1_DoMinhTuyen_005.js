"use strict";
class Person {
    constructor(id, name, email, phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        console.log(` ID: ${this.id}`);
        console.log(` Tên: ${this.name}`);
        console.log(` Email: ${this.email}`);
        console.log(` Phone: ${this.phone}`);
    }
}
class Book {
    constructor(bookId, title, price, amount, type, isAvailable) {
        this.bookId = bookId;
        this.title = title;
        this.price = price;
        this.amount = amount;
        this.type = type;
        this.isAvailable = isAvailable;
    }
}
