import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OwnerModule } from './owner/owner.module';
import { TopicModule } from './topic/topic.module';
import { PostModule } from './post/post.module';
import { Mongoose } from 'mongoose';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';



@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
        MongooseModule.forRoot('mongodb://localhost/nestjs-blog'),

    OwnerModule, TopicModule, PostModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
