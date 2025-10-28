import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Territory } from '../territories/territory.entity';

export enum LineType {
  MANUAL = 'Manual',
  RINGCENTRAL = 'RingCentral',
}

@Entity('telephony_lines')
export class TelephonyLine {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 50 })
  lineNumber!: string;

  @Column({ type: 'varchar', length: 20 })
  phoneNumber!: string;

  @Column({ type: 'enum', enum: LineType, default: LineType.MANUAL })
  lineType!: LineType;

  @Column({ type: 'uuid', nullable: true })
  assignedUserId?: string;

  @ManyToOne(() => User, user => user.assignedTelephonyLines, { nullable: true })
  @JoinColumn({ name: 'assignedUserId' })
  assignedUser?: User;

  @Column({ type: 'uuid', nullable: true })
  territoryId?: string;

  @ManyToOne(() => Territory, { nullable: true })
  @JoinColumn({ name: 'territoryId' })
  territory?: Territory;

  @Column({ default: true })
  active!: boolean;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt!: Date;
}
