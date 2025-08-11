import { createBookModel, type BookModel } from "../models/BookModel";

class GetBookByIdHandler{
    constructor(private readonly bookModelInstance: BookModel){}

    async processEvent(event:any){
        console.log('Event',event);

        const bookId = event.pathParameters.bookId;

        const book = await this.bookModelInstance.getBookById(bookId);

        return {
            statusCode: 200,
            body: JSON.stringify({data:book})
        }
    }
}



export async function handler(event: any){
    
    try{
        const bookModelInstance = createBookModel();
        const instance = new GetBookByIdHandler(bookModelInstance);

        return instance.processEvent(event);
    }catch(error){
        console.error("Get Book By id Error ", error);
        return {
            statusCode: 500,
            body:JSON.stringify({
                error: "Something went wrong. Please check logs."
            }),
        }
    }
    
}