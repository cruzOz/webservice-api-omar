import type { CustomerRepository } from "../../../domain/repositories/customer.repository";

export class GetAllCustomersUseCase {
    constructor(private repository: CustomerRepository) {}

    async execute() {
        return this.repository.findAll();
    }
}
