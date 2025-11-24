import { Module } from '@nestjs/common';
import { AgentContactService } from './agent-contact.service';
import { AgentContactController } from './agent-contact.controller';

@Module({
  controllers: [AgentContactController],
  providers: [AgentContactService],
})
export class AgentContactModule {}

