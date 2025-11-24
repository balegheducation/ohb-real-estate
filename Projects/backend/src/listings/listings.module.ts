import { Module } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { ListingsController, PropertyController, ProjectController, LandController } from './listings.controller';

@Module({
  controllers: [ListingsController, PropertyController, ProjectController, LandController],
  providers: [ListingsService],
})
export class ListingsModule {}

