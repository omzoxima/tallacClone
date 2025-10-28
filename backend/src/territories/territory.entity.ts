import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn, Index, ManyToMany } from 'typeorm';
import { Company } from '../company/company.entity';
import { User } from '../users/user.entity';
import { TelephonyLine } from '../telephony/telephony.entity';

@Entity('territories')
@Index(['name'])
@Index(['uniqueId'], { unique: true })
export class Territory {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: true })
  uniqueId?: string;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  region?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  doingBusinessAs?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  status?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  territoryOwner?: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  mobile?: string;

  @Column({ type: 'text', nullable: true })
  address?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  territoryManager?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email?: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  mapAddress?: string;

  @Column({ type: 'uuid', nullable: true })
  companyId?: string;

  @ManyToOne(() => Company, { nullable: true })
  @JoinColumn({ name: 'companyId' })
  company?: Company;

  // Territory Admin relationship
  @Column({ type: 'uuid', nullable: true })
  territoryAdminId?: string;

  @ManyToOne(() => User, user => user.ownedTerritories)
  @JoinColumn({ name: 'territoryAdminId' })
  territoryAdmin?: User;

  // Many-to-many relationship with users
  @ManyToMany(() => User, user => user.assignedTerritories)
  assignedUsers?: User[];

  // Many-to-many relationship with companies
  @ManyToMany(() => Company)
  assignedCompanies?: Company[];

  @OneToMany(() => TelephonyLine, telephonyLine => telephonyLine.territory)
  telephonyLines?: TelephonyLine[];

  @Column({ default: true })
  active!: boolean;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt!: Date;
}
