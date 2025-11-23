import { Injectable, NotFoundException } from '@nestjs/common';
import { User }  from  './entities/user.entity'
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { promises } from 'dns';


@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private  userRepository: Repository<User>,

    ) {}
    async create(CreateUserDto: CreateUserDto): Promise<User>{
        const newuser  = this.userRepository.create(CreateUserDto);
        return this.userRepository.save(newuser);
    }
    async findAll(): Promise<User[]> {
        return this.userRepository.find({
            order:   { id: 'ASC'}
        });
    }
    async findOne(id: number): Promise<User> {
        const user  = await this.userRepository.findOneBy({id})
        if (!user){
            throw new NotFoundException(`User ${id}'not found`);
        }
        return user;
    }
    async update(id: number, User: UpdateUserDto): Promise<User>{
        const updateUser = await this.userRepository.findOneBy({id});
        if (!updateUser)  {
            throw new NotFoundException(`User ${id}not found`);
        }
        Object.assign(updateUser, User);
        return this.userRepository.save(updateUser);
    }

    async remove(id: number):  Promise<void> {
        const deleteUser = await this.userRepository.delete({id});
        if  (!deleteUser.affected) {
            throw new NotFoundException(`User ${id}not found`);
        }
    }
    
}


