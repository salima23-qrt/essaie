
import { Injectable } from '@nestjs/common';
import { UserDto } from './dto/user.dto';


@Injectable()
export class UsersService {
  private users: UserDto[] = [
    {id: 1,
    firstName: 'salimla',
    lastName: 'qrt',
    age: 22,
  
  },{
    id: 2,
    firstName: 'latifa',
    lastName: 'elqrt',
    age: 25,
  }
    
  ];



  findAll(): UserDto[] {
    return this.users;
  }
}
