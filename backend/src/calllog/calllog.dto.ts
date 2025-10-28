import { IsString, IsOptional, IsEnum, IsInt, IsUUID, IsDateString } from 'class-validator';

export enum CallStatus {
  CONNECTED = 'Connected',
  NOT_CONNECTED = 'Not Connected',
  INTERESTED = 'Interested',
  NOT_INTERESTED = 'Not Interested',
  RESCHEDULED = 'Rescheduled',
  OTHER = 'Other',
}

export class CreateCallLogDto {
  @IsString()
  callType!: string;

  @IsOptional()
  @IsInt()
  callDuration?: number;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsString()
  feedback?: string;

  @IsEnum(CallStatus)
  status!: CallStatus;

  @IsOptional()
  @IsDateString()
  scheduledAt?: Date;

  @IsUUID()
  userId!: string;

  @IsUUID()
  prospectId!: string;
}

export class UpdateCallLogDto {
  @IsOptional()
  @IsString()
  callType?: string;

  @IsOptional()
  @IsInt()
  callDuration?: number;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsString()
  feedback?: string;

  @IsOptional()
  @IsEnum(CallStatus)
  status?: CallStatus;

  @IsOptional()
  @IsDateString()
  scheduledAt?: Date;
}