import {IsDateString, IsNotEmpty, IsNumber, IsString, Min, ValidateNested} from 'class-validator';
import { Type } from 'class-transformer';

class CategoriaDto {
    @IsString()
    @IsNotEmpty()
    nombre!: string;

    @IsString()
    @IsNotEmpty()
    descripcion!: string;
}

export class CreateProductoDto {
    @IsString()
    nombre!: string;

    @IsNumber()
    @Min(0)
    cantidad!: number;

    @IsDateString()
    fechaCompra!: Date;

    @IsDateString()
    fechaVencimiento!: Date;

    @ValidateNested()
    @Type(() => CategoriaDto)
    categoria!:CategoriaDto;
}