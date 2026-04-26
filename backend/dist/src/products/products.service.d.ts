import { PrismaService } from '../prisma.service';
interface CreateProductData {
    name: string;
    price: number;
    description?: string;
    inventory?: number;
}
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    createProduct(tenantId: string, data: CreateProductData): Promise<{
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
    getProductsByTenant(tenantId: string): Promise<{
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
