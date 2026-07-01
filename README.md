# 🛒 Mini E-commerce Website

A full-stack Mini E-commerce application built using **Node.js**, **Express.js**, **SQLite**, **HTML**, **CSS**, and **JavaScript**. This project demonstrates the practical implementation of **Data Structures & Algorithms (DSA)** in a real-world web application.

The application allows users to browse products, manage a shopping cart, and place orders while showcasing how different data structures can be used efficiently in backend development.

---

## 🚀 Features

- Browse products with category filtering
- Add products to the shopping cart
- Update product quantities
- Remove products from the cart
- Checkout with customer details
- Store orders in SQLite database
- View order history
- Responsive and user-friendly interface
- Prices displayed in Indian Rupees (₹)

---

# 🧠 Data Structures & Algorithms Used

| Feature | Implementation |
|----------|----------------|
| Product Catalog | Array |
| Shopping Cart | Singly Linked List |
| Order Management | SQLite Database |
| Product Search | Linear Search |
| CRUD Operations | REST APIs |

This project demonstrates how classical Data Structures can be integrated into modern web applications.

---

# 🛠️ Technologies Used

### Backend
- Node.js
- Express.js
- SQLite

### Frontend
- HTML5
- CSS3
- JavaScript (ES6)

### Computer Science Concepts
- Data Structures
- Algorithms
- REST APIs
- CRUD Operations
- JSON
- Client-Server Architecture

### Tools
- Git
- GitHub
- npm

---

# 📂 Project Structure

```text
mini-ecommerce/
│
├── data/
│   ├── catalog.js        # Product Catalog (Array)
│   └── cart.js           # Shopping Cart (Linked List)
│
├── db/
│   ├── init.js           # SQLite Database Initialization
│   └── orders.js         # Order Management
│
├── public/
│   ├── index.html
│   ├── app.js
│   ├── style.css
│   └── demo-standalone.html
│
├── server.js             # Express Server
├── package.json
└── README.md

📖 Application Workflow:

1. Browse Products
View all available products
Filter products by category

2. Shopping Cart
Add products
Increase/Decrease quantity
Remove products
View total amount

3. Checkout
Enter customer name
Enter email address
Place order

4. Order Storage

Orders are stored in the SQLite database.

After successful checkout:

Cart is cleared
Order ID is generated
Success message is displayed


🌐 REST API Endpoints
Products:
Method	          Endpoint	                      Description
GET	            api/products	                Get all products
GET	  /api/products?category=Electronics	Filter products
GET	          /api/products/:id                Get product by ID
Shopping Cart:

Method	            Endpoint	                  Description
GET	                 /api/cart	                    Get cart
POST	             /api/cart	                    Add item
PATCH	        /api/cart/:productId	         Update quantity
DELETE	        /api/cart/:productId	          Remove item

Orders:

Method	          Endpoint	    Description
POST	         /api/orders	Place order
GET	             /api/orders	View order history


🗄️ Database

The application uses SQLite to store order details.

The database is automatically created during the first execution.

Stored information includes:

Customer Name
Customer Email
Ordered Items
Total Amount
Order Date & Time


🎯 Learning Outcomes

Through this project, I learned:

Building REST APIs using Express.js
Backend development with Node.js
SQLite database integration
CRUD operations
Client-server communication
Practical implementation of Data Structures
Shopping cart management using Linked Lists
Product management using Arrays
DOM manipulation using JavaScript


🚀 Future Improvements
User Authentication (JWT)
Admin Dashboard
Product Search
Product Sorting
Wishlist
Payment Gateway Integration
Inventory Management
Product Reviews
Order Tracking
Docker Deployment


👩‍💻 Author

Sushumna Devi Gajarla

Electronics & Communication Engineering
Visvesvaraya National Institute of Technology (VNIT), Nagpur

GitHub: https://github.com/Sushumna09
