import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class ListingsService {
  private prisma: PrismaClient;

  constructor(prismaService: PrismaService) {
    this.prisma = prismaService;
  }

  async getPopularListings(limit: number = 6) {
    // Get popular items from each table
    const perTypeLimit = Math.ceil(limit / 3);

    const [projects, properties, lands] = await Promise.all([
      this.prisma.project.findMany({
        take: perTypeLimit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.property.findMany({
        take: perTypeLimit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.land.findMany({
        take: perTypeLimit,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    // Combine and add type field
    const allListings = [
      ...projects.map((p) => ({ ...p, type: 'project' })),
      ...properties.map((p) => ({ ...p, type: 'property' })),
      ...lands.map((l) => ({ ...l, type: 'land' })),
    ];

    // Shuffle and limit for variety
    const shuffled = allListings.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, limit);
  }

  async getPropertyById(id: string) {
    const property = await this.prisma.property.findUnique({
      where: { id },
    });

    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    return property;
  }

  async getProjectById(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return project;
  }

  async getLandById(id: string) {
    const land = await this.prisma.land.findUnique({
      where: { id },
    });

    if (!land) {
      throw new NotFoundException(`Land with ID ${id} not found`);
    }

    return land;
  }

  async searchListings(query: string, limit: number = 20) {
    // Search across all three tables using full-text search
    const searchTerm = query.toLowerCase();

    // Search in projects
    const projects = await this.prisma.project.findMany({
      where: {
        OR: [
          { name: { contains: searchTerm, mode: 'insensitive' } },
          { details: { contains: searchTerm, mode: 'insensitive' } },
          { city: { contains: searchTerm, mode: 'insensitive' } },
          { neighborhood: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
      take: Math.ceil(limit / 3),
    });

    // Search in properties
    const properties = await this.prisma.property.findMany({
      where: {
        OR: [
          { name: { contains: searchTerm, mode: 'insensitive' } },
          { details: { contains: searchTerm, mode: 'insensitive' } },
          { city: { contains: searchTerm, mode: 'insensitive' } },
          { neighborhood: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
      take: Math.ceil(limit / 3),
    });

    // Search in lands
    const lands = await this.prisma.land.findMany({
      where: {
        OR: [
          { name: { contains: searchTerm, mode: 'insensitive' } },
          { details: { contains: searchTerm, mode: 'insensitive' } },
          { city: { contains: searchTerm, mode: 'insensitive' } },
          { neighborhood: { contains: searchTerm, mode: 'insensitive' } },
        ],
      },
      take: Math.ceil(limit / 3),
    });

    return {
      projects: projects.map(p => ({ ...p, type: 'project' })),
      properties: properties.map(p => ({ ...p, type: 'property' })),
      lands: lands.map(l => ({ ...l, type: 'land' })),
    };
  }
}

