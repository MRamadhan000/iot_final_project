import { IsNumber, IsOptional } from 'class-validator';

export class CreateUVReadingDto {
  @IsNumber()
  uv_index_value: number;

  @IsOptional()
  timestamp?: Date;
}