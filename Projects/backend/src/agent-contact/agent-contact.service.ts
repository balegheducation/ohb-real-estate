import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAgentContactDto } from './dto/create-agent-contact.dto';

@Injectable()
export class AgentContactService {
  constructor(private prisma: PrismaService) {}

  async createContact(userId: string, createAgentContactDto: CreateAgentContactDto) {
    const { listingType, listingId, message } = createAgentContactDto;

    // Verify that the listing exists
    let listingExists = false;
    
    switch (listingType) {
      case 'property':
        const property = await this.prisma.property.findUnique({
          where: { id: listingId },
        });
        listingExists = !!property;
        break;
      
      case 'project':
        const project = await this.prisma.project.findUnique({
          where: { id: listingId },
        });
        listingExists = !!project;
        break;
      
      case 'land':
        const land = await this.prisma.land.findUnique({
          where: { id: listingId },
        });
        listingExists = !!land;
        break;
      
      default:
        throw new BadRequestException('Invalid listing type');
    }

    if (!listingExists) {
      throw new NotFoundException(`${listingType} with ID ${listingId} not found`);
    }

    // Create agent contact record
    const agentContact = await this.prisma.agentContact.create({
      data: {
        userId,
        listingType,
        listingId,
        message: message || null,
      },
    });

    return {
      success: true,
      message: 'Contact request submitted successfully',
      contactId: agentContact.id,
    };
  }
}

