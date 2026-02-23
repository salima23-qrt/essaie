import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class BooksClientService {
  constructor(@Inject('BOOKS_SERVICE') private booksClient: ClientProxy) {}

  async getAllBooks() {
    try {
      const books = await firstValueFrom(
        this.booksClient.send('findAllBooks', {}),
      );
      return books;
    } catch (error) {
      console.error('Error fetching books from Books service:', error);
      return [];
    }
  }

  async getBookById(id: number) {
    try {
      const book = await firstValueFrom(
        this.booksClient.send('findOneBook', id),
      );
      return book;
    } catch (error) {
      console.error('Error fetching book from Books service:', error);
      return null;
    }
  }
}
