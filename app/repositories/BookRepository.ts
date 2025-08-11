import type { BookBody } from "../handlers/CreateBook.js";

export type Book = {
    id:string,
    title:string
}
export class BookRepository{
    constructor() {}

    async createBook(bookData: BookBody): Promise<Book>{
        // Talk to database
        return {
            id: 'some-id',
            title : bookData.title
        };
    }

    async getBookById(bookId: string): Promise<Book | undefined>{
        // Talk to database
        return {
            id: bookId,
            title : "Book title"
        };
    }

    async getBooks(): Promise<Book[]>{
        // Talk to database
        return [
            {id: "some-id-1",title : "Book one"},
            {id: "some-id-2",title : "Book two"},
            {id: "some-id-3",title : "Book three"}
        ];
    }

    async deleteBookById(bookId: string): Promise<void>{}

    async updateBookById(bookId: string, bookData: BookBody): Promise<Book | undefined>{
        return {
            id: bookId,
            title : bookData.title
        };

    }
}

export function createBookRepository(){
    return new BookRepository();
}