import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return {
      message: 'Real Estate Platform API',
      version: '1.0.0',
      endpoints: {
        auth: '/auth/register, /auth/login',
        listings: '/listings/popular, /listings/search',
        property: '/property/:id',
        project: '/project/:id',
        land: '/land/:id',
        agentContact: '/agent-contact (POST, requires auth)',
      },
    };
  }
}

