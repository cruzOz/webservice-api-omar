import { Customer } from "../../../domain/entities/customer.entity";
import type { CustomerRepository } from "../../../domain/repositories/customer.repository";

export class CreateCustomerUseCase {
    constructor(private readonly repository: CustomerRepository) {}
    async execute(data: any) {
        // 🔥 Validaciones
        if (!data.name) {
            throw new Error("Customer name is required");
        }
        if (!data.email) {
            throw new Error("Customer email is required");
        }
        // 🔥 Crear entidad (igual que product)
        const customer = new Customer(
            data.id ?? data.code,
            data.name,
            data.phone,   // 👈 Pásalo aquí
            data.email,
            data.address  // 👈 Pásalo aquí
        );
        // 🔥 Guardar
        await this.repository.create(customer);
        return {
            success: true,
            data: customer,
        };
    }
}
