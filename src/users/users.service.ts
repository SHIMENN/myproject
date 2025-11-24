import { Injectable, NotFoundException } from '@nestjs/common';
import { User }  from  './entities/user.entity'
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';



//שירות לניהול משתמשים
@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private  userRepository: Repository<User>,

    ) {}



    //יצירת משתמש חדש   
    async create(CreateUserDto: CreateUserDto): Promise<User>{
        const newuser  = this.userRepository.create(CreateUserDto);
        return this.userRepository.save(newuser);
    }



    //החזרת כל המשתמשים 
    async findAll(): Promise<User[]> {
        return this.userRepository.find({
            order:   { id: 'ASC'}
        });
    }




    //החזרת משתמש לפי מזהה  
    async findOne(id: number): Promise<User> {
        if (!id){
            throw new NotFoundException(`User ID is required`);
        }
        const user  = await this.userRepository.findOneBy({id})
        if (!user){
            throw new NotFoundException(`User ${id}'not found`);
        }
        return user;
    }



    //עדכון משתמש קיים  
    async update(id: number, User: UpdateUserDto): Promise<User>{
        const updateUser = await this.userRepository.findOneBy({id});
        if (!updateUser)  {
            throw new NotFoundException(`User ${id}not found`);
        }
        Object.assign(updateUser, User);
        return this.userRepository.save(updateUser);
    }




    //מחיקת משתמש קיים  
    async delete(id: number):  Promise<void> {
        const deleteUser = await this.userRepository.delete({id});
        if  (!deleteUser.affected) {
            throw new NotFoundException(`User ${id}not found`);
        }
    }


    //חיפוש משתמש לפי שם משתמש  
    async findbyUsername(username:  string): Promise<User>{
        if (!username){
            throw new NotFoundException(`Username  is required`);
        }
        const user = await this.userRepository.findOne({where: {name: username}
        });
        if (!user){
            throw new NotFoundException(`User with username: ${username} not found`);
        }
        return user;
    }
    
}


