import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany, Index, ManyToMany, JoinTable } from 'typeorm';
import { Territory } from '../territories/territory.entity';
import { Prospect } from '../prospect/prospect.entity';
import { TelephonyLine } from '../telephony/telephony.entity';
import { CallLog } from '../calllog/calllog.entity';
import { Knowledge } from '../knowledge/knowledge.entity';

export enum Role {
  CORPORATE = 'corporate_admin',
  BUSINESS_HEAD = 'business_head',
  TERRITORY_ADMIN = 'territory_admin',
  TERRITORY_MANAGER = 'territory_manager',
  SALES_REP = 'sales_representative',
}

@Entity('users')
@Index(['email'], { unique: true })
@Index(['firstName', 'lastName'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100 })
  firstName!: string;

  @Column({ type: 'varchar', length: 100 })
  lastName!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  passwordHash?: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  location?: string;

  @Column({ type: 'enum', enum: Role, default: Role.SALES_REP })
  role!: Role;

  @Column({ type: 'varchar', length: 500, nullable: true })
  photo?: string;

  @Column({ default: true })
  active!: boolean;

  // Business Head relationship
  @Column({ type: 'uuid', nullable: true })
  businessHeadId?: string;

  @ManyToOne(() => User, user => user.territoryAdmins)
  @JoinColumn({ name: 'businessHeadId' })
  businessHead?: User;

  @OneToMany(() => User, user => user.businessHead)
  territoryAdmins?: User[];

  // Many-to-many relationship with territories
  @ManyToMany(() => Territory, territory => territory.assignedUsers)
  @JoinTable({
    name: 'user_territories',
    joinColumn: { name: 'userId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'territoryId', referencedColumnName: 'id' }
  })
  assignedTerritories?: Territory[];

  // Territory ownership (for territory admins)
  @OneToMany(() => Territory, territory => territory.territoryAdmin)
  ownedTerritories?: Territory[];

  // Telephony lines assigned to user
  @OneToMany(() => TelephonyLine, telephonyLine => telephonyLine.assignedUser)
  assignedTelephonyLines?: TelephonyLine[];

  @Column({ type: 'varchar', length: 255, nullable: true })
  inviteToken?: string;

  @Column({ type: 'timestamptz', nullable: true })
  inviteExpiresAt?: Date;

  @OneToMany(() => Prospect, prospect => prospect.assignedUser)
  assignedProspects?: Prospect[];

  // Created by relationship for user hierarchy
  @Column({ type: 'uuid', nullable: true })
  createdById?: string;

  @ManyToOne(() => User, user => user.createdUsers, { nullable: true })
  @JoinColumn({ name: 'createdById' })
  createdBy?: User;

  @OneToMany(() => User, user => user.createdBy)
  createdUsers?: User[];

  @OneToMany(() => Prospect, prospect => prospect.assignedUser)
  prospects?: Prospect[];

  // Helper methods for role hierarchy
  canCreateUser(targetRole: Role): boolean {
    const hierarchy = {
      [Role.CORPORATE]: [Role.BUSINESS_HEAD, Role.TERRITORY_ADMIN],
      [Role.BUSINESS_HEAD]: [Role.TERRITORY_ADMIN],
      [Role.TERRITORY_ADMIN]: [Role.TERRITORY_MANAGER, Role.SALES_REP],
      [Role.TERRITORY_MANAGER]: [Role.SALES_REP],
      [Role.SALES_REP]: []
    };
    return (hierarchy[this.role] as any)?.includes(targetRole) || false;
  }

  canViewTerritory(territoryId: string): boolean {
    if (this.role === Role.CORPORATE) return true;
    return this.assignedTerritories?.some((t: any) => t.id === territoryId) || false;
  }

  canManageTerritory(): boolean {
    return this.role === Role.CORPORATE;
  }
}
