import {Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn} from "typeorm";

@Entity({
  name: 'user', schema: 'public'
})
export class User {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({type: 'varchar', length: '255', unique: true})
  email: string;

  @Column({type: 'varchar', length: 150})
  password: string;

  @CreateDateColumn({type: 'timestamptz', default: ()=> 'CURRENT_TIMESTAMP', name: 'created_at'})
  createdAt: Date;

  @UpdateDateColumn({type: 'timestamptz', default: ()=> 'CURRENT_TIMESTAMP', name: 'updated_at'})
  updatedAt: Date;


}
