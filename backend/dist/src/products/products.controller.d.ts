import { ProductsService } from './products.service';
interface AuthenticatedRequest {
    user: {
        tenantId: string;
        userId: string;
        email: string;
    };
}
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    createProduct(req: AuthenticatedRequest, body: Record<string, any>): Promise<{
        id: string;
        name: string;
        description: string | null;
        price: number;
        inventory: number;
        imageUrl: string | null;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
    }>;
    getProducts(req: AuthenticatedRequest): Promise<{
        id: string;
        name: string;
        description: string | null;
        price: number;
        inventory: number;
        imageUrl: string | null;
        createdAt: Date;
        updatedAt: Date;
        tenantId: string;
    }[]>;
}
export {};
