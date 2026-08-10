import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProjectDocument = Project & Document;

@Schema({ timestamps: true })
export class Project {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ default: '' })
  description: string;

  @Prop({
    default: 'no_priority',
    enum: ['no_priority', 'urgent', 'high', 'medium', 'low'],
  })
  priority: string;

  // Lead / owner of the project
  @Prop({ type: Types.ObjectId, ref: 'User' })
  lead: Types.ObjectId;

  @Prop()
  dueDate: Date;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
