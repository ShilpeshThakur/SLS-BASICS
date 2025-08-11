import { createBookModel, type BookModel } from "../models/BookModel";

class GetBooksHandler{
    constructor(private readonly bookModelInstance: BookModel){}

    async processEvent(event:any){
        console.log('Event',event);

        const books = await this.bookModelInstance.getBooks();
        return {
            statusCode: 200,
            body: JSON.stringify({data:books})
        }

    }
}

export async function handler(event: any){
    try{
        const bookModelInstance = createBookModel();
        const instance = new GetBooksHandler(bookModelInstance);

        return instance.processEvent(event);
    }catch(error){
        console.error("Get All Books error ", error);
        return {
            statusCode: 500,
            body:JSON.stringify({
                error:"Something went Wrong please check logs"
            })
        }
    }
}