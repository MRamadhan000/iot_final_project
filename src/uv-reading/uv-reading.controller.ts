import { Body, Controller, Get, Post } from '@nestjs/common';
import { UVReadingService } from './uv-reading.service';
import { CreateUVReadingDto } from './dto/create-uv-reading.dto';

@Controller('uv-readings')
export class UVReadingController {
  constructor(private readonly uvService: UVReadingService) { }

  @Post()
  create(@Body() dto: CreateUVReadingDto) {
    return this.uvService.create(dto);
  }

  @Get('all')
  findAll() {
    return this.uvService.findAll();
  }

  @Get('latest')
  findLatest() {
    return this.uvService.findLatest();
  }

  @Get('last-hour')
  findLastHour() {
    return this.uvService.findLastHour();
  }
}