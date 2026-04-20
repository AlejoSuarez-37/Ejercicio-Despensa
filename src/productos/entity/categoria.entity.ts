import { Producto } from "@/productos/entity/producto.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Categoria {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  nombre!: string;

  @Column()
  descripcion!: string;

  @OneToMany(() => Producto, (p) => p.categoria)
  productos!: Producto[];
}