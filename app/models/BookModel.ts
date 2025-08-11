import type { BookBody } from "../handlers/CreateBook";
import { BookRepository, createBookRepository, type Book } from "../repositories/BookRepository";

export class BookModel{
    constructor(
        private readonly bookRepositoryInstance: BookRepository
    ){}
    
    async createBook(bookData: BookBody): Promise<Book> {
        // other mapping or structural logic
        return this.bookRepositoryInstance.createBook(bookData)
    }

    async getBookById(bookId: string): Promise<Book | undefined>{
        return this.bookRepositoryInstance.getBookById(bookId);
    }

    async getBooks(): Promise<Book[]>{
        return this.bookRepositoryInstance.getBooks();
    }

    async deleteBookById(bookId: string): Promise<void>{
        return this.bookRepositoryInstance.deleteBookById(bookId);
    }

    async updateBookById(bookId: string, bookData: BookBody): Promise<Book | undefined>{
        return this.bookRepositoryInstance.updateBookById(bookId,bookData);
    }
}

export function createBookModel(){
    const bookRepositoryInstatnce = createBookRepository();
    return new BookModel(bookRepositoryInstatnce);
}