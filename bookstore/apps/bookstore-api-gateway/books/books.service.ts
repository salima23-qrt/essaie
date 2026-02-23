import { Inject, Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(@Inject('BOOKS_SERVICE') private booksClient) {}
  create(createBookDto: CreateBookDto) {
    return this.booksClient.send('createBook' , createBookDto);
  }

  findAll() {
    return this.booksClient.send('findAllBooks' , {});
  }

  findOne(id: number) {
    return this.booksClient.send('findOneBook' , {id});
  }

  update(id: number, updateBookDto: UpdateBookDto) {
    return this.booksClient.send('updateBook' , {id, ...updateBookDto});
  }

  remove(id: number) {
    return this.booksClient.send('removeBook' , {id});
  }
}
