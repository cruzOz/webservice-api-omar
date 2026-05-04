import { Product } from "../../../domain/entities/product.entity";
import type {ProductRepository} from "../../../domain/repositories/product.repository";

export class CreateProductUseCase {
    constructor(private readonly repository: ProductRepository) {}
    async execute(data: any) {
        // Busca en 'code' O en 'id'
        const finalCode = data.code || data.id;

        if (!finalCode) {
            throw new Error("Product code is required");
        }

        const product = new Product(
            finalCode, // 👈 Usa la variable que extrajimos
            data.description,
            data.category,
            Number(data.price),
            Number(data.stock),
            data.taxable === true || data.taxable === 1
        );

        await this.repository.create(product);
        return { success: true, data: product };
    }
    }


