import { MoreThan } from 'typeorm';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UVReading } from './entities/uv-reading.entity';
import { CreateUVReadingDto } from './dto/create-uv-reading.dto';

@Injectable()
export class UVReadingService {
  constructor(
    @InjectRepository(UVReading)
    private readonly uvRepo: Repository<UVReading>,
  ) { }

  async create(dto: CreateUVReadingDto) {
    try {
      // ===== VALIDASI MANUAL TAMBAHAN =====

      // Pastikan uv_index_value adalah angka
      if (isNaN(dto.uv_index_value)) {
        throw new BadRequestException('uv_index_value must be a number');
      }

      // Validasi timestamp jika diberikan
      if (dto.timestamp && isNaN(new Date(dto.timestamp).getTime())) {
        throw new BadRequestException('Invalid timestamp format');
      }

      const data = this.uvRepo.create(dto);
      return await this.uvRepo.save(data);

    } catch (err) {
      console.error('Error creating UV reading:', err);

      // Jika error dari Nest (BadRequest) → lempar lagi
      if (err instanceof BadRequestException) {
        throw err;
      }

      throw new InternalServerErrorException('Failed to save UV reading');
    }
  }

  async findAll() {
    try {
      return await this.uvRepo.find({
        order: { timestamp: 'DESC' },
      });
    } catch (err) {
      console.error('Error fetching UV readings:', err);
      throw new InternalServerErrorException('Failed to fetch data');
    }
  }

  async findLatest() {
    try {
      return await this.uvRepo.findOne({
        where: {},                 // tambahkan ini
        order: { timestamp: 'DESC' },
      });
    } catch (err) {
      console.error('Error fetching latest UV reading:', err);
      throw new InternalServerErrorException('Failed to fetch latest data');
    }
  }


  async findLastHour() {
    try {
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000); // 1 jam sebelumnya
      return await this.uvRepo.find({
        where: {
          timestamp: MoreThan(oneHourAgo), // ambil semua timestamp > 1 jam lalu
        },
        order: { timestamp: 'DESC' },
      });
    } catch (err) {
      console.error('Error fetching last hour UV readings:', err);
      throw new InternalServerErrorException('Failed to fetch last hour data');
    }
  }
}