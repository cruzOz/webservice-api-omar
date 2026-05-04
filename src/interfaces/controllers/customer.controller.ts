import { CreateCustomerUseCase } from "../../application/use-cases/customer/create-customer.usecase";
import { GetCustomerByIdUseCase } from "../../application/use-cases/customer/get-customer-by-id.usecase";
import { UpdateCustomerUseCase } from "../../application/use-cases/customer/update-customer.usecase";
import { DeleteCustomerUseCase } from "../../application/use-cases/customer/delete-customer.usecase";
import { GetAllCustomersUseCase } from "../../application/use-cases/customer/get-all-customers.usecase";

export class CustomerController {
    constructor(
        private readonly createCustomer: CreateCustomerUseCase,
        private readonly getAllCustomers: GetAllCustomersUseCase,
        private readonly getByIdCustomer: GetCustomerByIdUseCase,
        private readonly updateCustomer: UpdateCustomerUseCase,
        private readonly deleteCustomer: DeleteCustomerUseCase
    ) {}
    async getAll() {
        try {
            return await this.getAllCustomers.execute();
        } catch (error) {
            return this.handleError(error);
        }}
    async getById(id: string) {
        try {
            return await this.getByIdCustomer.execute(id);
        } catch (error) {
            return this.handleError(error);
        }}
    async create(data: any) {
        try {
            this.validateCreate(data);
            return await this.createCustomer.execute(data);
        } catch (error) {
            return this.handleError(error);
        }
    }
    async update(id: string, data: any) {
        try {
            return await this.updateCustomer.execute(id, data);
        } catch (error) {
            return this.handleError(error);
        }
    }

    async delete(id: string) {
        try {
            return await this.deleteCustomer.execute(id);
        } catch (error) {
            return this.handleError(error);
        }
    }

    // interfaces/controllers/customer.controller.ts

    private validateCreate(data: any) {
        // Si no viene 'id' ni 'code', lanzamos error antes de intentar insertar
        if (!data.id && !data.code) throw new Error("Customer ID/Code is required");
        if (!data.name) throw new Error("Customer name is required");
        if (!data.email) throw new Error("Email is required");
    }

    private handleError(error: any) {
        console.error(error);
        return {
            success: false,
            message: error.message || "Internal Server Error",
        };
    }
}