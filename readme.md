
// README.md
# Smart Inventory & Order Manager Backend

A simple Node.js backend for managing products and orders with automatic stock management and low stock alerts.

## Features

- **Product Management (CRUD)**
  - Create, read, update, delete products
  - Schema and API-level validations
  - Required fields: name, price
  - Automatic stock management

- **Order Management**
  - Create orders with multiple products
  - Automatic stock reduction
  - Stock validation before order placement

- **Low Stock Alerts**
  - Automatic detection after each order
  - Console log alerts (easily extendable to email)

- **Sales History**
  - View all orders with product details
  - Timestamps for order tracking

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables in `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/inventory_manager
   PORT=3000
   ```

4. Start the server:
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders
- `GET /api/orders` - Get all orders (sales history)
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order

## Example Usage

### Create Product
```json
POST /api/products
{
  "name": "Laptop",
  "description": "Gaming laptop",
  "price": 999.99,
  "stock": 10,
  "lowStockThreshold": 3
}
```

### Create Order
```json
POST /api/orders
{
  "items": [
    {
      "productId": "64a1b2c3d4e5f6789012345a",
      "quantity": 2
    }
  ]
}
```

## Project Structure

```
/
├── models/
│   ├── Product.js
│   └── Order.js
├── routes/
│   ├── productRoutes.js
│   └── orderRoutes.js
├── controllers/
│   ├── productController.js
│   └── orderController.js
├── validators/
│   ├── productValidators.js
│   └── orderValidators.js
├── server.js
├── package.json
└── README.md
```

## Technologies Used

- **Express.js** - Web framework
- **MongoDB & Mongoose** - Database and ODM
- **express-validator** - Input validation
- **cors** - Cross-origin requests
- **dotenv** - Environment variables