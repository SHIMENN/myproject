import {IsNotEmpty, IsString,Length,IsInt,Min} from "class-validator";

export class CreateEquipmentDto {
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
    @IsInt()
    @Min(0)
    amount: string;

}