import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

// Note: No foreign key join here — companyId is just stored as a plain number.
// The relationship is managed at the application level via TCP call to company-service.

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column()
  companyId: number; // References company in company-service DB

  @Column({
    type: 'enum',
    enum: ['planning', 'active', 'completed', 'on_hold'],
    default: 'planning',
  })
  status: string;

  @Column({ type: 'date', nullable: true })
  startDate: Date;

  @Column({ type: 'date', nullable: true })
  endDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
