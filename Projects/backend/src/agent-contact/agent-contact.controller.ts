import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AgentContactService } from './agent-contact.service';
import { CreateAgentContactDto } from './dto/create-agent-contact.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('agent-contact')
export class AgentContactController {
  constructor(private agentContactService: AgentContactService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async createContact(@Request() req, @Body() createAgentContactDto: CreateAgentContactDto) {
    return this.agentContactService.createContact(req.user.id, createAgentContactDto);
  }
}

