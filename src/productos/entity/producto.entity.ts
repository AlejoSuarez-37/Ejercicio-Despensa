import { Categoria } from "@/productos/entity/categoria.entity";
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne} from "typeorm";

@Entity()
export class Producto {
    @PrimaryGeneratedColumn()
    id!: number;
    
    @Column({ unique: true })
    nombre!: string;

    @Column()
    cantidad!: number;

    @Column()
    fechaCompra!: Date;
    
    @Column()
    fechaVencimiento!: Date;

    @ManyToOne(() => Categoria, (c) => c.productos, {eager: true,})
    categoria!: {nombre: string,descripcion: string};
}