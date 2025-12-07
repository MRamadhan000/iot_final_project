import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UVReadingService } from './uv-reading.service';
import { UVReadingController } from './uv-reading.controller';
import { UVReading } from './entities/uv-reading.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UVReading])],
  controllers: [UVReadingController],
  providers: [UVReadingService],
})
export class UvReadingModule {}
