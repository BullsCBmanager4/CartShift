import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

interface CreateProductData {
  name: string;
  price: number;
  description?: string;
  inventory?: number;
}

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async createProduct(tenantId: string, data: CreateProductData) {
    // Tenancy Isolation: Automatically inject the tenantId into the query.
    return this.prisma.product.create({
      data: {
        ...data,
        tenantId, // Ensure it's tied to the authenticated user's tenant
      },
    });
  }

  async getProductsByTenant(tenantId: string) {
    // Tenancy Isolation: Only query products where tenantId matches
    return this.prisma.product.findMany({
      where: {
        tenantId,
      },
    });
  }
}
