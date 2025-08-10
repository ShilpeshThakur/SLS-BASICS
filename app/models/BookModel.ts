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
}

export function createBookModel(){
    const bookRepositoryInstatnce = createBookRepository();
    return new BookModel(bookRepositoryInstatnce);
}