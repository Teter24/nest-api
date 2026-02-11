import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Argot {
    @PrimaryGeneratedColumn()
    id: number;
    @Column()
    mot: string;
    @Column()
    decenie: number;
    @Column()
    signification: string;
    @Column()
    actuel: boolean;
    @Column()
    ville: string;
}
