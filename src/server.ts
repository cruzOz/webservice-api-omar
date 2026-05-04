import { Elysia } from "elysia";

// 🔹 Routes
import { productRoutes } from "./interfaces/routes/product.routes";
import { customerRoutes } from "./interfaces/routes/customer.routes";

// 🔹 Controllers
import { ProductController } from "./interfaces/controllers/product.controller";
import { CustomerController } from "./interfaces/controllers/customer.controller";

// 🔹 Repositories
import { ProductRepositoryImpl } from "./infrastructure/repositories/product.repository.impl";
import { CustomerRepositoryImpl } from "./infrastructure/repositories/customer.repository.impl";

// 🔹 Use cases PRODUCT
import { GetAllProductsUseCase } from "./application/use-cases/product/get-all-products.usecase";
import { GetProductByCodeUseCase } from "./application/use-cases/product/get-product-by-code.usecase";
import { CreateProductUseCase } from "./application/use-cases/product/create-product.usecase";
import { UpdateProductUseCase } from "./application/use-cases/product/update-product.usecase";
import { DeleteProductUseCase } from "./application/use-cases/product/delete-product.usecase";

// 🔹 Use cases CUSTOMER
import { GetAllCustomersUseCase } from "./application/use-cases/customer/get-all-customers.usecase";
import { GetCustomerByIdUseCase } from "./application/use-cases/customer/get-customer-by-id.usecase";
import { CreateCustomerUseCase } from "./application/use-cases/customer/create-customer.usecase";
import { UpdateCustomerUseCase } from "./application/use-cases/customer/update-customer.usecase";
import { DeleteCustomerUseCase } from "./application/use-cases/customer/delete-customer.usecase";

const server = new Elysia();
// ================= PRODUCT =================
const productRepository = new ProductRepositoryImpl();
const productController = new ProductController(
    new CreateProductUseCase(productRepository),
    new GetAllProductsUseCase(productRepository),
    new GetProductByCodeUseCase(productRepository),
    new UpdateProductUseCase(productRepository),
    new DeleteProductUseCase(productRepository)
);
// ================= CUSTOMER =================
const customerRepository = new CustomerRepositoryImpl();
const customerController = new CustomerController(
    new CreateCustomerUseCase(customerRepository),
    new GetAllCustomersUseCase(customerRepository),
    new GetCustomerByIdUseCase(customerRepository),
    new UpdateCustomerUseCase(customerRepository),
    new DeleteCustomerUseCase(customerRepository)
);
// 🔥 ROUTES
server.use((app) => productRoutes(app, productController));
server.use((app) => customerRoutes(app, customerController));

server.listen(3000);

console.log("✅ Server running on http://localhost:3000");