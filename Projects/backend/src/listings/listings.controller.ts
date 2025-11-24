import { Controller, Get, Param, Query } from '@nestjs/common';
import { ListingsService } from './listings.service';

@Controller('listings')
export class ListingsController {
  constructor(private listingsService: ListingsService) {}

  @Get('popular')
  async getPopular(@Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit, 10) : 6;
    return this.listingsService.getPopularListings(limitNum);
  }

  @Get('search')
  async search(@Query('q') query: string, @Query('limit') limit?: string) {
    if (!query) {
      return { projects: [], properties: [], lands: [] };
    }
    const limitNum = limit ? parseInt(limit, 10) : 20;
    return this.listingsService.searchListings(query, limitNum);
  }
}

@Controller('property')
export class PropertyController {
  constructor(private listingsService: ListingsService) {}

  @Get(':id')
  async getProperty(@Param('id') id: string) {
    return this.listingsService.getPropertyById(id);
  }
}

@Controller('project')
export class ProjectController {
  constructor(private listingsService: ListingsService) {}

  @Get(':id')
  async getProject(@Param('id') id: string) {
    return this.listingsService.getProjectById(id);
  }
}

@Controller('land')
export class LandController {
  constructor(private listingsService: ListingsService) {}

  @Get(':id')
  async getLand(@Param('id') id: string) {
    return this.listingsService.getLandById(id);
  }
}

