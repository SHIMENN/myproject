import { Injectable,NotFoundException } from '@nestjs/common';
import { CreateEquipmentDto} from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';
import { Equipment} from './entities/equipment.entity';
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
        return await this.equipmentRepository.find({
            order:{id:'ASC'}
        });
    }


    async findOne(id:number): Promise<Equipment>{
        const equipment  =  await this.equipmentRepository.findOneBy({id});
        if (!equipment)throw new  NotFoundException (`equpment${id} not found`)
            return equipment
}

    async update (id: number, equipment: UpdateEquipmentDto): Promise <Equipment>{
        const  UpdateEquipment = await  this.equipmentRepository.findOneBy({id});
        if (!UpdateEquipment) throw new NotFoundException('equipment');
        Object.assign(equipment,UpdateEquipment)
        return  this.equipmentRepository.save(equipment)
    }

    async delete (id:number):  Promise<void>{
        const deleteEqupment = await this.equipmentRepository.delete(id)
        if (!deleteEqupment.affected) throw new NotFoundException(`equpment ${id} is required`);
       } 
    async  findByname  (name: string): Promise<Equipment>{
        const equipment =  await this.equipmentRepository.findOne({where: {name}});
        if (!equipment){
            throw new NotFoundException(`equpment ${name} not found`)
        }
        return equipment;
    }
}