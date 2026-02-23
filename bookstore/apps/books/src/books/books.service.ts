import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BookDto } from './dto/book.dto';
import { Book } from './dto/book.entity';
import { Repository } from 'typeorm/repository/Repository.js';
import { InjectRepository } from '@nestjs/typeorm';





@Injectable()
export class BooksService {
  
  
  constructor(@InjectRepository(Book) private readonly crudCityRepository: Repository<Book>) {}
//   private books: BookDto[] = [
//     {
//         id: 1,
//         title: 'The Great Gatsby', 
//         author: 'F. Scott Fitzgerald',
//         rating: 4.5,
//     },
//     {
//         id: 2,
//         title: 'To Kill a Mockingbird', 
//         author: 'Harper Lee',
//         rating: 4.8,
//     },
// ];
  create(createBookDto: CreateBookDto) {

    const newBook = this.crudCityRepository.create(createBookDto);
    return this.crudCityRepository.save(newBook);
  }

  findAll() {
    return this.crudCityRepository.find();
  }

  async findOne(id: number) {
    return await this.crudCityRepository.findOne( {where : { id } });
  }

  async update(id: number, updateBookDto: UpdateBookDto) {
    const bookEdit =await  this.crudCityRepository.findOne({where: { id }});
    if (bookEdit) {
        Object.assign(bookEdit, updateBookDto);
        return this.crudCityRepository.save(bookEdit);
    }
  }

  async remove(id: number) {
    const bookDelete = await this.crudCityRepository.findOne({where: { id }});
    if (bookDelete) {
        return this.crudCityRepository.remove(bookDelete);
    }
  }
}
