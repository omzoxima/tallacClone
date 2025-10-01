import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Territory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('text', { array: true, nullable: true })
  zipCodes: string[];

  @Column({ nullable: true })
  ownerCompanyName: string;

  @Column({ nullable: true })
  ownerContactEmail: string;
}
