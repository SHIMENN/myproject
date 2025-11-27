import { Controller, Get, Post, Put, Delete, Body, Param, Query} from '@nestjs/common';
import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';
import { Equipment } from './entities/equipment.entity';
import { EquipmentService } from './equipment.service';



@Controller('equipment')
export class EquipmentController {
    constructor(private readonly equipmentService: EquipmentService) {}


    @Post()
    async create(@Body() createEquipmentDto: CreateEquipmentDto): Promise<Equipment> {
        return await this.equipmentService.create(createEquipmentDto);
    }
    @Get()
    async findAll(): Promise<Equipment[]> {
        return await this.equipmentService.findAll();
    }
    @Get(':id')
    async findOne(@Param('id') id: number): Promise<Equipment> {
        return  await this.equipmentService.findOne(id);
    }

    @Put(':id')
    async update(@Param('id')id: number, @Body() updateEquipmentDto: UpdateEquipmentDto): Promise<Equipment> {
        return await this.equipmentService.update(id, updateEquipmentDto);
    }
    @Delete(':id')
    async delete(@Param('id')id:  number,): Promise<void> {
        return await this.equipmentService.delete(id);
    }
    @Get('name/:name')
    async findByname(@Param('name')name:string): Promise<Equipment>{
        return await this.equipmentService.findByname(name);
    }
}
