import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Producto } from './entity/producto.entity';
import { Repository } from 'typeorm';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Categoria } from '@/productos/entity/categoria.entity';

@Injectable()
export class ProductosService {
    constructor(
    @InjectRepository(Producto)
    private readonly productoRepo: Repository<Producto>,
    @InjectRepository(Categoria)
    private readonly categoriaRepo: Repository<Categoria>,
    ) {}

    findAll() {
        return this.productoRepo.find();
    }

    async findOne(id:number) {
        const producto = await this.productoRepo.findOneBy({ id });
        if(!producto){
            throw new NotFoundException(`Producto con id ${id} no encontrado.`);
        }
        return producto;
    }

    async create(dto: CreateProductoDto) {
        const existeProducto = await this.productoRepo.findOneBy({nombre:dto.nombre});
        if (existeProducto) {
            throw new ConflictException(`El producto ${dto.nombre} ya existe.`);
        }
        let categoria = await this.categoriaRepo.findOneBy({nombre: dto.categoria.nombre});
        if (!categoria) {
            categoria = this.categoriaRepo.create({
            nombre: dto.categoria.nombre,
            descripcion: dto.categoria.descripcion
            })
        }
        categoria = await this.categoriaRepo.save(categoria);
        const producto = this.productoRepo.create({...dto,categoria});
        return this.productoRepo.save(producto);
    }

    async update(id:number, dto:UpdateProductoDto) {
        const producto = await this.findOne(id);
        if (!producto) {
            throw new ConflictException(`El producto ${dto.nombre} no existe.`);
        }
        return this.productoRepo.save(producto);
    }

    async remove(id:number) {
        const producto = await this.findOne(id);
        return await this.productoRepo.remove(producto);
    }

    async filter(nombre?: string, categoriaNombre?: string) {
        return this.productoRepo.find({
            where: {
                ...(nombre && { nombre }),
                ...(categoriaNombre && {
                categoria: { nombre: categoriaNombre }}),
            },
            relations: ['categoria'],
        });
    }

    async proximosAVencer(dias: number = 7) {
        const fechaLimite = new Date();
        fechaLimite.setDate(fechaLimite.getDate() + dias);
        return this.productoRepo
            .createQueryBuilder('producto')
            .where('producto.fechaVencimiento IS NOT NULL')
            .andWhere('producto.fechaVencimiento <= :fecha', {fecha: fechaLimite})
            .getMany();
    }
}
