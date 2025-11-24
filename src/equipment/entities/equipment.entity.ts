import { Entity,PrimaryGeneratedColumn,Column,OneToMany } from "typeorm";

@Entity("equipment")
export class Equipment {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    name: string;
    @Column()
    category: string;
    @Column()
    amount: string;
}