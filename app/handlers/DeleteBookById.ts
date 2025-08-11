import { createBookModel, type BookModel } from "../models/BookModel";

class DeleteBookByIdHandler{
    constructor(private readonly bookModelInstance: BookModel){}

    async ProcessEvent(event:any){

        console.log('Event',event);

        const bookId = event.pathParameters.bookId;

        const book = await this.bookModelInstance.deleteBookById(bookId);

        return {
            statusCode: 203,
            body: JSON.stringify({message: "Book is Deleted"})
        }
    }
}


export async function handler(event: any){
    try{
        const bookModelInstance = createBookModel();
        const instance = new DeleteBookByIdHandler(bookModelInstance);
        
        return instance.ProcessEvent(event);
    }catch(error){
        console.log("Delete book by id error ",error);
        return {
            statusCode: 500,
            body:JSON.stringify({
                error: "Something went wrong. Please check logs."
            }),
        }
    }
}