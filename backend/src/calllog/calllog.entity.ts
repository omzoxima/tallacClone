import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Prospect } from '../prospect/prospect.entity';

export enum CallStatus {
  CONNECTED = 'connected',
  NOT_CONNECTED = 'not_connected',
  INTERESTED = 'interested',
  NOT_INTERESTED = 'not_interested',
  CALLBACK_REQUESTED = 'callback_requested',
  RESCHEDULED = 'rescheduled',
}

export enum CallType {
  LEAD = 'lead',
  PROSPECT = 'prospect',
}

@Entity('call_logs')
export class CallLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  userId!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user!: User;

  @Column({ type: 'uuid' })
  prospectId!: string;

  @ManyToOne(() => Prospect)
  @JoinColumn({ name: 'prospectId' })
  prospect!: Prospect;

  @Column({ type: 'enum', enum: CallType })
  callType!: CallType;

  @Column({ type: 'enum', enum: CallStatus })
  status!: CallStatus;

  @Column({ type: 'text', nullable: true })
  notes?: string;

  @Column({ type: 'text', nullable: true })
  feedback?: string;

  @Column({ type: 'timestamptz', nullable: true })
  scheduledAt?: Date;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  createdAt!: Date;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt!: Date;
}