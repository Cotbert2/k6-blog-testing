import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Owner, OwnerDocument } from './schemas/owner.schema';
import { CreateOwnerDto } from './dto/create-owner.dto';
import { UpdateOwnerDto } from './dto/update-owner.dto';

@Injectable()
export class OwnerService {
  constructor(
    @InjectModel(Owner.name) private ownerModel: Model<OwnerDocument>,
  ) {}

  async create(createOwnerDto: CreateOwnerDto) {
    const createdOwner = new this.ownerModel(createOwnerDto);
    return createdOwner.save();
  }

  async findAll() {
    return this.ownerModel.find().exec();
  }

  async findOne(id: string) {
    return this.ownerModel.findById(id).exec();
  }

  async update(id: string, updateOwnerDto: UpdateOwnerDto) {
    return this.ownerModel
      .findByIdAndUpdate(id, updateOwnerDto, { new: true })
      .exec();
  }

  async remove(id: string) {
    return this.ownerModel.findByIdAndDelete(id).exec();
  }
}
