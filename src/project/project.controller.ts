import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  ValidationPipe,
} from '@nestjs/common';
import { ProjectService } from './project.service';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';

@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  // POST /projects  → Create project (validates companyId via TCP)
  @Post()
  create(@Body(ValidationPipe) createProjectDto: CreateProjectDto) {
    return this.projectService.create(createProjectDto);
  }

  // GET /projects  → Get all projects
  @Get()
  findAll() {
    return this.projectService.findAll();
  }

  // GET /projects/company/:companyId  → Get all projects for a company
  @Get('company/:companyId')
  findByCompany(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.projectService.findByCompany(companyId);
  }

  // GET /projects/:id  → Get single project
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.projectService.findOne(id);
  }

  // GET /projects/:id/with-company  → Get project + company details
  @Get(':id/with-company')
  findOneWithCompany(@Param('id', ParseIntPipe) id: number) {
    return this.projectService.findOneWithCompany(id);
  }

  // PUT /projects/:id  → Update project
  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateProjectDto: UpdateProjectDto,
  ) {
    return this.projectService.update(id, updateProjectDto);
  }

  // DELETE /projects/:id  → Delete project
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.projectService.remove(id);
  }
}
