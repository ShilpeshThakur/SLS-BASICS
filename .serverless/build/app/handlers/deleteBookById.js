"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// app/handlers/deleteBookById.ts
var deleteBookById_exports = {};
__export(deleteBookById_exports, {
  handler: () => handler
});
module.exports = __toCommonJS(deleteBookById_exports);

// app/repositories/BookRepository.ts
var BookRepository = class {
  constructor() {
  }
  async createBook(bookData) {
    return {
      id: "some-id",
      title: bookData.title
    };
  }
  async getBookById(bookId) {
    return {
      id: bookId,
      title: "Book title"
    };
  }
  async getBooks() {
    return [
      { id: "some-id-1", title: "Book one" },
      { id: "some-id-2", title: "Book two" },
      { id: "some-id-3", title: "Book three" }
    ];
  }
  async deleteBookById(bookId) {
  }
  async updateBookById(bookId, bookData) {
    return {
      id: bookId,
      title: bookData.title
    };
  }
};
function createBookRepository() {
  return new BookRepository();
}

// app/models/BookModel.ts
var BookModel = class {
  constructor(bookRepositoryInstance) {
    this.bookRepositoryInstance = bookRepositoryInstance;
  }
  async createBook(bookData) {
    return this.bookRepositoryInstance.createBook(bookData);
  }
  async getBookById(bookId) {
    return this.bookRepositoryInstance.getBookById(bookId);
  }
  async getBooks() {
    return this.bookRepositoryInstance.getBooks();
  }
  async deleteBookById(bookId) {
    return this.bookRepositoryInstance.deleteBookById(bookId);
  }
  async updateBookById(bookId, bookData) {
    return this.bookRepositoryInstance.updateBookById(bookId, bookData);
  }
};
function createBookModel() {
  const bookRepositoryInstatnce = createBookRepository();
  return new BookModel(bookRepositoryInstatnce);
}

// app/handlers/deleteBookById.ts
var DeleteBookByIdHandler = class {
  constructor(bookModelInstance) {
    this.bookModelInstance = bookModelInstance;
  }
  async ProcessEvent(event) {
    console.log("Event", event);
    const bookId = event.pathParameters.bookId;
    const book = await this.bookModelInstance.deleteBookById(bookId);
    return {
      statusCode: 203,
      body: JSON.stringify({ message: "Book is Deleted" })
    };
  }
};
async function handler(event) {
  try {
    const bookModelInstance = createBookModel();
    const instance = new DeleteBookByIdHandler(bookModelInstance);
    return instance.ProcessEvent(event);
  } catch (error) {
    console.log("Delete book by id error ", error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Something went wrong. Please check logs."
      })
    };
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  handler
});
//# sourceMappingURL=deleteBookById.js.map
