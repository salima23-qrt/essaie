import { Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Column } from 'typeorm';
@Entity({name: 'book'})



export class Book {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column({unique: true})
    title!: string;


    @Column({type: 'text', nullable: true})
    author! : string;


    @Column({default: 0})
    rating!: number;
}
