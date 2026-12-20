import { Module } from '@nestjs/common';
import { NinjasController } from './ninjas.controller.js';
import { NinjasService } from './ninjas.service.js';

@Module({
  controllers: [NinjasController],
  providers: [NinjasService]
})
export class NinjasModule {}
