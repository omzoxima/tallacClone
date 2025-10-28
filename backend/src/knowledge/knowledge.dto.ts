import { IsString, IsOptional, IsEnum, IsUUID } from 'class-validator';

export enum Visibility {
  GLOBAL = 'global',
  TERRITORY = 'territory',
  ROLE = 'role',
}

export class CreateKnowledgeDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsEnum(Visibility)
  visibility!: Visibility;

  @IsOptional()
  @IsUUID()
  territoryId?: string;
}

export class UpdateKnowledgeDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(Visibility)
  visibility?: Visibility;

  @IsOptional()
  @IsUUID()
  territoryId?: string;
}