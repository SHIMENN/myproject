import  {IsString,IsEmail,Length,MinLength} from 'class-validator';
export class CreateUserDto {
    @IsString()
    @MinLength(2)
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @Length(4,50)
    password: string;
}