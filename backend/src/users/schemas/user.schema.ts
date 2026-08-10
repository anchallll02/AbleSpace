import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  fullName: string;

  @Prop({ trim: true })
  username: string;

  @Prop({ trim: true })
  title: string;

  @Prop({ lowercase: true, trim: true, sparse: true, unique: true })
  email: string;

  @Prop({ default: '' })
  avatarUrl: string;

  // true for "Continue as Guest" sessions
  @Prop({ default: false })
  isGuest: boolean;

  // UI preferences (persist across refresh, per Figma "Change Theme" / "Color Mode")
  @Prop({ default: 'light', enum: ['light', 'dark'] })
  theme: string;

  @Prop({
    default: 'blue',
    enum: ['amber', 'blue', 'pink', 'rose', 'emerald', 'black'],
  })
  colorMode: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
