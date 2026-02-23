import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    constructor(
        @Inject('USERS_SERVICE') private readonly usersClient,
        @Inject('BOOKS_SERVICE') private readonly booksClient,
    ) {}
    
    findAll() {
        return this.usersClient.send('users.findAll' , {});
    }

    findAllBooks() {
        return this.booksClient.send('findAllBooks' , {});
    }
}
