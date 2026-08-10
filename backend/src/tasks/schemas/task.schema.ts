import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TaskDocument = Task & Document;

@Schema({ _id: true, timestamps: true })
export class Subtask {
  @Prop({ required: true })
  title: string;

  @Prop({
    default: 'no_priority',
    enum: ['no_priority', 'urgent', 'high', 'medium', 'low'],
  })
  priority: string;

  @Prop({ type: [Types.ObjectId], ref: 'User', default: [] })
  members: Types.ObjectId[];

  @Prop()
  dueDate: Date;

  @Prop({ default: false })
  done: boolean;
}
export const SubtaskSchema = SchemaFactory.createForClass(Subtask);

@Schema({ _id: true, timestamps: true })
export class Comment {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  author: Types.ObjectId;

  @Prop({ required: true })
  text: string;
}
export const CommentSchema = SchemaFactory.createForClass(Comment);

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true, trim: true })
  title: string;

  @Prop({ default: '' })
  description: string;

  @Prop({ type: Types.ObjectId, ref: 'Project' })
  project: Types.ObjectId;

  @Prop({
    default: 'todo',
    enum: ['backlog', 'todo', 'doing', 'on_hold', 'completed'],
  })
  status: string;

  @Prop({
    default: 'no_priority',
    enum: ['no_priority', 'urgent', 'high', 'medium', 'low'],
  })
  priority: string;

  @Prop({ type: [Types.ObjectId], ref: 'User', default: [] })
  members: Types.ObjectId[];

  @Prop({ type: Types.ObjectId, ref: 'User' })
  reporter: Types.ObjectId;

  @Prop({ type: [String], default: [] })
  labels: string[];

  @Prop()
  startDate: Date;

  @Prop()
  dueDate: Date;

  @Prop({ type: [SubtaskSchema], default: [] })
  subtasks: Subtask[];

  @Prop({ type: [CommentSchema], default: [] })
  comments: Comment[];

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;
}

export const TaskSchema = SchemaFactory.createForClass(Task);
