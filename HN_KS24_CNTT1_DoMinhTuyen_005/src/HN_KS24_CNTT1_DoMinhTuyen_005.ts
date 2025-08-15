class Person {
    private id: number;
    private name: string;
    private email: string;
    private phone: string;
    constructor(id: number, name: string, email: string, phone: string) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails(): void {
        console.log(` ID: ${this.id}`);
        console.log(` Tên: ${this.name}`);
        console.log(` Email: ${this.email}`);
        console.log(` Phone: ${this.phone}`);
    }
}

abstract class Book {
    private bookId: number;
    title: string;
    price: number;
    amount: number;
    type: any;
    isAvailable: boolean;
    constructor(bookId: number, title: string, price: number, amount: number, type: string, isAvailable: boolean) {
        this.bookId = bookId;
        this.title = title;
        this.price = price;
        this.amount = amount;
        this.type = type;
        this.isAvailable = isAvailable;
    }
    borrowBook(): void {
        if (this.amount > 0) {
            this.amount--;
        }
        if (this.amount === 0) {
            this.isAvailable = false;
        }
    }
    returnBook(): void {
        this.amount++;
        if (this.amount > 0) {
            this.isAvailable = true;
        }
    }
    abstract calculateLateFee(daysLate: number): number;

    getBookId(): number {
        return this.bookId;
    }
}

class FictionBook extends Book {
    constructor(bookId: number, title: string, price: number, amount: number) {
        super(bookId, title, price, amount, "Tiểu thuyết");
    }
    calculateLateFee(daysLate: number): number {
        return daysLate * 5000;
    }
}

class ScienceBook extends Book {
    constructor(bookId: number, title: string, price: number, amount: number) {
        super(bookId, title, price, amount, "Khoa học");
    }
    calculateLateFee(daysLate: number): number {
        return daysLate * 10000;
    }
}

class HistoryBook extends Book {
    constructor(bookId: number, title: string, price: number, amount: number) {
        super(bookId, title, price, amount, "Lịch sử");
    }
    calculateLateFee(daysLate: number): number {
        return daysLate * 7000;
    }
}

class Borrowing {
    transactionId: number;
    borrower: Person;
    book: Book;
    days: number;
    totalCost: number;
    constructor(transactionId: number, borrower: Person, book: Book, days: number, totalCost: number) {
        this.transactionId = transactionId;
        this.borrower = borrower;
        this.book = book;
        this.days = days;
        this.totalCost = totalCost;
    }
    getDetails(): void {
        console.log(` Mã mượn sách: ${this.transactionId}`);
        console.log(` Người mượn: ${this.borrower}`);
        console.log(` Sách được mượn: ${this.book}`);
        console.log(` Số ngày mượn: ${this.days}`);
        console.log(` Tổng chi phí: ${this.totalCost}`);
    }
}

class Repository<T extends Record<string, any>> {
    find(arg0: (b: any) => boolean) {
        throw new Error("Method not implemented.");
    }
    items: T[] = [];
    add(item: T): void {
        this.items.push(item);
    }
    getAll(): T[] {
        return this.items;
    }
}

class LibraryManager {
    booksRepo: Repository<Book> = new Repository<Book>();
    borrowersRepo: Repository<Person> = new Repository<Person>();
    borrowingRepo: Repository<Borrowing> = new Repository<Borrowing>();
    addBook(b: Book): void {
        const id = prompt("Book ID: ");
        const title = prompt("Tiêu đề: ");
        const price = prompt("Giá sách: ");
        const amount = prompt("Số lượng: ");
        let type = prompt("Thể loại(Tiểu thuyết, Khoa học, Lịch sử): ");
        if (type === "Tiểu thuyết") {
            b = new FictionBook(id, title, price, amount)
        } else if (type === "Khoa học") {
            b = new ScienceBook(id, title, price, amount)
        } else if (type === "Lịch sử") {
            b = new HistoryBook(id, title, price, amount)
        }
        if (b) {
            this.booksRepo.add(b)
            console.log("Thêm sách thành công");
        } else {
            console.log("Loại sách không hợp lệ");
        }
    }
    addBorrow(): Person {
        const id = prompt("ID: ");
        const name = prompt("Tên: ");
        const email = prompt("Email: ");
        const phone = prompt("Số điện thoại: ");
        const p = new Person(id, name, email, phone);
        this.borrowersRepo.add(p);
        console.log("Đã thêm người");
        return p;
    }
    borrowBook(bookId: number, BorrowerId: number): Booking {
        let borrower: any = this.booksRepo.find(b => b.id === borrower);
        if (!borrower) {
            console.log("Người mượn không tồn tại");
            return;
        }
        let book = this.booksRepo.find(b => b.id === bookId);
        if (!bookId) {
            console.log("Sách không tồn tại");
            return;
        }
    }
    returnBook(): void {
        const bookId = parseInt("Nhập mã sách trả: ");
        const daysLate = parseInt(("Nhập số ngày trễ: "));
        const borrowing = this.borrowingRepo.getAll().find(b => b.book.getBookId() === bookId);
        if (borrowing) {
            borrowing.book.returnBook();
            const lateFee = borrowing.book.calculateLateFee(daysLate);
            console.log(` Phí trễ: ${lateFee}`);
        } else {
            console.log("Không tìm thấy");
        }
    }
}


const li = new LibraryManager();

do {
    let menu = prompt(`
    1. Thêm người mượn
    2. Thêm sách
    3. Hiển thị toàn bộ người mượn
    4. Hiển thị toàn bộ người cho mượn
    5. Trả sách
    6. Hiển thị toàn bộ sách có thể mượn
    7. Hiển thị toàn bộ sách của người mượn
    8. Tổng doanh thu
    9. Đếm số lượng sách theo từng thể loại
    10. Thoát chương trình
    `);
    switch (menu) {
        case "1":
            li.addBorrow();
            break;
        case "2":
            li.addBook;
            break;
        case "3":
            break;
        case "4":
            break;
        case "5":
            li.returnBook
            break;
        case "6":
            break;
        case "7":
            break;
        case "8":
            break;
        case "9":
            break;
        case "10":
            console.log("Thoát chương trình");
            break;
        default:
            console.log("Không hợp lệ");
            break;
    }
} while (menu !=="10");

