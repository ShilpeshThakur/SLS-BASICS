import type { BookBody } from "../handlers/CreateBook.js";

export type Book = {
    id:string,
    title:string
}
export class BookRepository{
    constructor() {}

    async createBook(bodyData: BookBody): Promise<Book>{
        // Talk to database
        return {
            id: 'some-id',
            title : bodyData.title
        };
    }
}

export function createBookRepository(){
    return new BookRepository();
}