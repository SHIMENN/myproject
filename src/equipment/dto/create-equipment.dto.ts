import {IsPositive,IsNotEmpty, IsString,Length,IsInt,Min} from "class-validator";

export class CreateEquipmentDto {

    @IsInt()
    @IsPositive()
    id: number;
    
    @IsString()
    @IsNotEmpty()
    @Length(2, 50)
    name: string;

     @IsString()
    @IsNotEmpty()
    @Length(2, 50)
    category: string;


    @IsString()
    @IsNotEmpty()
    @IsPositive()
    amount: string;

}