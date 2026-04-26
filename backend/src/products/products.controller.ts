import { Controller, Post, Body, UseGuards, Req, Get } from '@nestjs/common';
import { ProductsService } from './products.service';
import { AuthGuard } from '@nestjs/passport';

interface AuthenticatedRequest {
  user: {
    tenantId: string;
    userId: string;
    email: string;
  };
}

@Controller('products')
@UseGuards(AuthGuard('jwt'))
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  async createProduct(
    @Req() req: AuthenticatedRequest,
    @Body() body: Record<string, any>,
  ) {
    // req.user is populated by JwtStrategy and contains the tenantId
    const { tenantId } = req.user;

    // In a real app, use proper DTO classes
    const productData = {
      name: String(body.name),
      price: Number(body.price),
      description: body.description ? String(body.description) : undefined,
      inventory: body.inventory ? Number(body.inventory) : 0,
    };

    return this.productsService.createProduct(tenantId, productData);
  }

  @Get()
  async getProducts(@Req() req: AuthenticatedRequest) {
    const { tenantId } = req.user;
    return this.productsService.getProductsByTenant(tenantId);
  }
}
