import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { AddCommentDto, CreateTaskDto, UpdateTaskDto } from './dto/task.dto';

const POPULATE_FIELDS = [
  { path: 'members', select: 'fullName username avatarUrl' },
  { path: 'reporter', select: 'fullName username avatarUrl' },
  { path: 'project', select: 'name' },
  { path: 'comments.author', select: 'fullName username avatarUrl' },
];

@Injectable()
export class TasksService {
  constructor(@InjectModel(Task.name) private taskModel: Model<TaskDocument>) {}

  create(dto: CreateTaskDto, userId: string) {
    return this.taskModel.create({ ...dto, createdBy: userId });
  }

  async findAll(filters: { project?: string; status?: string; priority?: string; search?: string }) {
    const query: Record<string, any> = {};
    if (filters.project) query.project = filters.project;
    if (filters.status) query.status = filters.status;
    if (filters.priority) query.priority = filters.priority;
    if (filters.search) query.title = { $regex: filters.search, $options: 'i' };

    return this.taskModel.find(query).populate(POPULATE_FIELDS).sort({ createdAt: -1 });
  }

  async findOne(id: string) {
    const task = await this.taskModel.findById(id).populate(POPULATE_FIELDS);
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async update(id: string, dto: UpdateTaskDto) {
    const task = await this.taskModel
      .findByIdAndUpdate(id, dto, { new: true })
      .populate(POPULATE_FIELDS);
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }

  async remove(id: string) {
    const res = await this.taskModel.findByIdAndDelete(id);
    if (!res) throw new NotFoundException('Task not found');
    return { deleted: true };
  }

  async addComment(id: string, dto: AddCommentDto, authorId: string) {
    const task = await this.taskModel.findByIdAndUpdate(
      id,
      { $push: { comments: { text: dto.text, author: authorId } } },
      { new: true },
    ).populate(POPULATE_FIELDS);
    if (!task) throw new NotFoundException('Task not found');
    return task;
  }
}
