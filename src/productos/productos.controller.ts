import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Controller('productos')
export class ProductosController {
    constructor(private productosService: ProductosService) {}

    @Get()
    findAll() {
        return this.productosService.findAll();
    }

    @Get('filtro')
    filter(
        @Query('nombre') nombre?:string,
        @Query('categoria') categoria?: string) {
        return this.productosService.filter(nombre, categoria);
    }

    @Get('vencimientos')
    proximos() {
    return this.productosService.proximosAVencer();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productosService.findOne(id);
    }

    @Post()
    create(@Body() createProductoDto: CreateProductoDto) {
        return this.productosService.create(createProductoDto);
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateProductoDto) {
        return this.productosService.update(id, dto);
    }


    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id:number){
        this.productosService.remove(id);
    }

}
