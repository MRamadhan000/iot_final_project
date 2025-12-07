import { PartialType } from '@nestjs/mapped-types';
import { CreateUVReadingDto } from './create-uv-reading.dto';

export class UpdateUvReadingDto extends PartialType(CreateUVReadingDto) {}
