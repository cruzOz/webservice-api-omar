import {
    mysqlTable,
    varchar,
    boolean,
    int,
    decimal,
    bigint,
    timestamp
} from "drizzle-orm/mysql-core";

// --------------------
// 📦 PRODUCTS
// --------------------
export const products = mysqlTable("products", {
    code: varchar("code", { length: 50 }).primaryKey(),
    description: varchar("description", { length: 255 }).notNull(),
    category: varchar("category", { length: 200 }).notNull(),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    stock: int("stock"), // puede ser null
    taxable: boolean("taxable").notNull().default(true),
});

// --------------------
// 👤 CUSTOMERS
// --------------------
export const customers = mysqlTable("customers", {
    id: varchar("id", { length: 50 }).primaryKey(),
    name: varchar("name", { length: 200 }).notNull(),
    email: varchar("email", { length: 200 }).notNull(),
    phone: varchar("phone", { length: 20 }).notNull(),
    address: varchar("address", { length: 255 }).notNull(),
});

// --------------------
// 🧾 ORDERS
// --------------------
export const orders = mysqlTable("orders", {
    id: bigint("id", { mode: "number" })
        .autoincrement()
        .primaryKey(),

    customerId: varchar("customer_id", { length: 50 }).notNull(),

    createdAt: timestamp("created_at").defaultNow(),
});

// --------------------
// 📄 ORDER DETAILS
// --------------------
export const orderDetails = mysqlTable("order_details", {
    id: bigint("id", { mode: "number" })
        .autoincrement()
        .primaryKey(),

    orderId: bigint("order_id", { mode: "number" }).notNull(),
    productCode: varchar("product_code", { length: 50 }).notNull(),

    quantity: int("quantity").notNull(),
    unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
});