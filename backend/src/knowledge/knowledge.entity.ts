import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Knowledge {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  fileUrl: string;

  @Column()
  mimeType: string;

  @Column('text', { array: true, nullable: true })
  visibleToRoles: string[];

  @Column()
  createdBy: string;
}
