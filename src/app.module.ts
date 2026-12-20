import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { NinjasModule } from './ninjas/ninjas.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [NinjasModule, UsersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
