import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { Project } from './project.entity';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,

    // Inject the TCP client that connects to company-service
    @Inject('COMPANY_SERVICE')
    private companyClient: ClientProxy,
  ) {}

  // Verify company exists via TCP call to company-service
  private async verifyCompanyExists(companyId: number): Promise<void> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const exists = await firstValueFrom(
      this.companyClient.send({ cmd: 'company_exists' }, companyId),
    );
    if (!exists) {
      throw new BadRequestException(
        `Company with ID ${companyId} does not exist`,
      );
    }
  }

  // Create a new project
  async create(createProjectDto: CreateProjectDto): Promise<Project> {
    await this.verifyCompanyExists(createProjectDto.companyId);
    const project = this.projectRepository.create(createProjectDto);
    return await this.projectRepository.save(project);
  }

  // Get all projects
  async findAll(): Promise<Project[]> {
    return await this.projectRepository.find();
  }

  // Get all projects for a specific company
  async findByCompany(companyId: number): Promise<Project[]> {
    await this.verifyCompanyExists(companyId);
    return await this.projectRepository.find({ where: { companyId } });
  }

  // Get one project by ID
  async findOne(id: number): Promise<Project> {
    const project = await this.projectRepository.findOne({ where: { id } });
    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }
    return project;
  }

  // Get one project + fetch its company details via TCP
  async findOneWithCompany(id: number): Promise<any> {
    const project = await this.findOne(id);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const company = await firstValueFrom(
      this.companyClient.send({ cmd: 'get_company' }, project.companyId),
    );
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    return { ...project, company };
  }

  // Update a project
  async update(
    id: number,
    updateProjectDto: UpdateProjectDto,
  ): Promise<Project> {
    const project = await this.findOne(id);
    Object.assign(project, updateProjectDto);
    return await this.projectRepository.save(project);
  }

  // Delete a project
  async remove(id: number): Promise<{ message: string }> {
    const project = await this.findOne(id);
    await this.projectRepository.remove(project);
    return { message: `Project with ID ${id} deleted successfully` };
  }
}
