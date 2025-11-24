import { Controller,Post,Get,Put,Delete,Body,Param,Query } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';  
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';


@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}


    @Post()
    async create(@Body() CreateUserDto: CreateUserDto): Promise<User> {
        return await this.usersService.create(CreateUserDto);
    }
    @Get()
    async findAll(): Promise<User[]> {
        return await this.usersService.findAll();
    }
    @Get(':id')
    async findOne(@Param('id') id: number): Promise<User> {
        return  await this.usersService.findOne(id);
    }
    @Put(':id')
    async update(@Param('id')id: number, @Body() updateUserDto: UpdateUserDto): Promise<User> {
        return await this.usersService.update(id, updateUserDto);
    }
    @Delete(':id')
    async delete(@Param('id')id:  number,): Promise<void> {
        return await this.usersService.delete(id);
    }
    @Get('username/:username')
    async findbyUsername(@Param('username')username:string): Promise<User>{
        return await this.usersService.findbyUsername(username);
    }
}