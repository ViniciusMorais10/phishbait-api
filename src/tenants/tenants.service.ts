import { Injectable } from '@nestjs/common';
import { CreateTenantDTO } from './dto/create-tenant.dto';
import { PrismaService } from 'src/core/prisma/prisma.service';

@Injectable()
export class TenantsService {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: CreateTenantDTO) {
    return this.prisma.tenant.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.tenant.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.tenant.findUnique({
      where: {
        id,
      },
    });
  }
}
