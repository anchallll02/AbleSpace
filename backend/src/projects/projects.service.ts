import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project, ProjectDocument } from './schemas/project.schema';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name) private projectModel: Model<ProjectDocument>,
  ) {}

  create(dto: CreateProjectDto, userId: string) {
    return this.projectModel.create({ ...dto, createdBy: userId });
  }

  findAll() {
    return this.projectModel.find().populate('lead', 'fullName username avatarUrl').sort({ createdAt: -1 });
  }

  async findOne(id: string) {
    const project = await this.projectModel
      .findById(id)
      .populate('lead', 'fullName username avatarUrl');
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async update(id: string, dto: UpdateProjectDto) {
    const project = await this.projectModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async remove(id: string) {
    const res = await this.projectModel.findByIdAndDelete(id);
    if (!res) throw new NotFoundException('Project not found');
    return { deleted: true };
  }
}
