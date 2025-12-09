import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CreateTenantDTO } from './dto/create-tenant.dto';
import { TenantsService } from './tenants.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { GetUser } from 'src/auth/get-user.decorator';

@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}
  @Post()
  create(@Body() data: CreateTenantDTO) {
    return this.tenantsService.create(data);
  }

  @Get()
  findAll() {
    return this.tenantsService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@GetUser() user) {
    return user;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tenantsService.findOne(id);
  }
}
