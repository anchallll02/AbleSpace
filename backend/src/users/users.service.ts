import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async createGuest(): Promise<UserDocument> {
    const guestNumber = Math.floor(1000 + Math.random() * 9000);
    return this.userModel.create({
      fullName: `Guest ${guestNumber}`,
      username: `guest${guestNumber}`,
      isGuest: true,
    });
  }

  async findOrCreateByEmail(email: string, fullName?: string) {
    let user = await this.userModel.findOne({ email });
    if (!user) {
      user = await this.userModel.create({
        email,
        fullName: fullName || email.split('@')[0],
        username: email.split('@')[0],
        isGuest: false,
      });
    }
    return user;
  }

  async findById(id: string) {
    const user = await this.userModel.findById(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async updateProfile(id: string, dto: UpdateProfileDto) {
    const user = await this.userModel.findByIdAndUpdate(id, dto, {
      new: true,
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }
}
