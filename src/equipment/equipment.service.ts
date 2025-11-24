import { Injectable,NotFoundException } from '@nestjs/common';
import { CreateEquipmentDto} from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';
import { Equipment } from './entities/equipment.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';


@Injectable()
export class EquipmentService {
    constructor(
        @InjectRepository(Equipment)
        private equipmentRepository: Repository<Equipment>,
    ) {}


    //יצירת משתמש חדש
    async create(createEquipmentDto: CreateEquipmentDto): Promise<Equipment> {
        const equipment = this.equipmentRepository.create(createEquipmentDto);
       return this.equipmentRepository.save(equipment);
        
    }


    //החזרת כל המשתמשים
    async  findAll():Promise <Equipment[]>{
        return 
    }
}
