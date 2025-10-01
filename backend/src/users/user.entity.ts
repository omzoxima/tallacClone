import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum Role {
  CORPORATE = 'corporate_admin',
  BUSINESS = 'business_coach',
  TERRITORY_ADMIN = 'territory_admin',
  TERRITORY_MANAGER = 'territory_manager',
  SALES = 'sales_user',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  passwordHash: string;

  @Column({ nullable: true })
  name: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  location: string;

  @Column({ nullable: true })
  territory: string;

  @Column({ type: 'enum', enum: Role, default: Role.SALES })
  role: Role;

  @Column({ default: true })
  active: boolean;

  @Column('text', { array: true, nullable: true })
  territoryIds: string[];

  @Column('text', { array: true, nullable: true })
  assignedUserIds: string[];

  @Column({ nullable: true })
  inviteToken: string;

  @Column({ type: 'timestamptz', nullable: true })
  inviteExpiresAt: Date;
}
