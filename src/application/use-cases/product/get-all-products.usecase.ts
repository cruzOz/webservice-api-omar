import type { ProductRepository } from "../../../domain/repositories/product.repository";

export class GetAllProductsUseCase {
    constructor(private repository: ProductRepository) {}
    async execute() {
        return this.repository.findAll();
    }
}
