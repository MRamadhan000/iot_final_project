import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('uv_readings')
export class UVReading {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'float', nullable: false })
  uv_index_value: number;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  timestamp: Date;
}