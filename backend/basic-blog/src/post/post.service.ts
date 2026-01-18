import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './schemas/post.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(
    @InjectModel(Post.name) private postModel: Model<PostDocument>,
  ) {}

  async create(createPostDto: CreatePostDto) {
    const createdPost = new this.postModel(createPostDto);
    return createdPost.save();
  }

  async findAll() {
    return this.postModel
      .find()
      .populate('owner')
      .populate('topic')
      .exec();
  }

  async findOne(id: string) {
    return this.postModel
      .findById(id)
      .populate('owner')
      .populate('topic')
      .exec();
  }

  async update(id: string, updatePostDto: UpdatePostDto) {
    return this.postModel
      .findByIdAndUpdate(id, updatePostDto, { new: true })
      .populate('owner')
      .populate('topic')
      .exec();
  }

  async remove(id: string) {
    return this.postModel.findByIdAndDelete(id).exec();
  }
}
