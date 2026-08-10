import { IsDateString, IsIn, IsMongoId, IsOptional, IsString } from 'class-validator';

const PRIORITIES = ['no_priority', 'urgent', 'high', 'medium', 'low'];

export class CreateProjectDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(PRIORITIES)
  priority?: string;

  @IsOptional()
  @IsMongoId()
  lead?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}

export class UpdateProjectDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(PRIORITIES)
  priority?: string;

  @IsOptional()
  @IsMongoId()
  lead?: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string;
}
