import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { Project } from './project.entity';
import { ProjectController } from './project.controller';
import { ProjectService } from './project.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Project]),

    // Register TCP client pointing to company-service
    ClientsModule.register([
      {
        name: 'COMPANY_SERVICE', // Injection token
        transport: Transport.TCP,
        options: {
          host: process.env.COMPANY_SERVICE_HOST || 'localhost',
          port: Number(process.env.COMPANY_SERVICE_PORT) || 3001,
        },
      },
    ]),
  ],
  controllers: [ProjectController],
  providers: [ProjectService],
})
export class ProjectModule {}
