import { createBookModel, type BookModel } from "../models/BookModel";
import { bookSchema } from "./CreateBook";


class GetBookByIdHandler {
    constructor(private readonly bookModelInstance: BookModel){}

    async processEvent(event:any){
        console.log("Event", event);

        const bookId = event.pathParameters.bookId;
        
        const body = JSON.parse(event.body);

        const safeBody = bookSchema.parse(body);

        const book = await this.bookModelInstance.updateBookById(
            bookId,
            safeBody
        );

        return {
            statusCode: 200,
            body: JSON.stringify({data:book})
        };
    }
}


export async function handler(event: any){  
    try{
        const bookModelInstance = createBookModel();
        const instance = new GetBookByIdHandler(bookModelInstance);

        return instance.processEvent(event);
    }catch(error){
        console.error("Get Book By Id error ", error);
        return {
            statusCode: 500,
            body: JSON.stringify({
                error:"Something went wrong Please check logs",
            }),
        }

    }
}