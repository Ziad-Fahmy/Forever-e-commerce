# Forever E-Commerce

A full-stack e-commerce web application built with the **MERN stack** - MongoDB, Express.js, React and Node.js. Forever is a modern online storefront with a responsive React frontend and an Express/MongoDB API.

## Overview

Forever is a complete online shopping experience: customers can browse the product collection, view product details, manage a cart, place orders and track their order history. The frontend is a single-page application powered by React and Vite, styled with Tailwind CSS and routed with React Router. The API layer is built with Node.js and Express, with MongoDB as the data store.

## Features

### Storefront

- Responsive layout with desktop navigation and a mobile sidebar menu
- Home page with hero banner, best sellers and latest collection
- Product collection browsing
- Product detail pages with images, ratings and descriptions
- About and Contact pages
- Central shop context for products, currency and delivery fee
- Client-side routing for all store pages

### In progress

- Shopping cart and checkout flow
- User login and account pages
- Order history

### Planned

- Express + MongoDB REST API
- JWT-based authentication with protected routes
- Payment gateway integration (Stripe / Razorpay)
- Admin dashboard for managing products and orders

## Tech Stack

| Layer    | Technology                                                |
| -------- | --------------------------------------------------------- |
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router 7           |
| Backend  | Node.js, Express.js                                       |
| Database | MongoDB (with Mongoose)                                   |
| Linting  | Oxlint                                                    |

## Project Structure

```text
Forever-E-Commerce/
├── frontEnd/                  # React storefront
│   ├── public/
│   ├── src/
│   │   ├── assets/            # Images, icons and product data
│   │   ├── components/        # Navbar, Hero, ProductItem, BestSeller, ...
│   │   ├── context/           # ShopContext (products, currency, delivery fee)
│   │   ├── pages/             # Home, Collection, Product, Cart, Login, ...
│   │   ├── App.jsx            # Route definitions
│   │   ├── main.jsx           # Application entry point
│   │   └── index.css          # Tailwind entry stylesheet
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── backEnd/                   # Express + MongoDB API
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- npm
- [MongoDB](https://www.mongodb.com/) (local instance or MongoDB Atlas) - for the API

### Frontend

```bash
cd frontEnd
npm install
npm run dev
```

The storefront runs at `http://localhost:5173`.

### Backend (API)

The Express API lives in `backEnd/` and connects the storefront to MongoDB. Once the API package is set up:

```bash
cd backEnd
npm install
npm run dev
```

The API is configured through a `.env` file in `backEnd/`:

```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/forever
JWT_SECRET=your_jwt_secret
```

## Frontend Scripts

Run these from the `frontEnd/` directory:

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR        |
| `npm run build`   | Build the production bundle to `dist/`    |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Lint the codebase with Oxlint            |

## Routes

| Route                | Page        | Description                              |
| -------------------- | ----------- | ---------------------------------------- |
| `/`                  | Home        | Hero, best sellers and latest collection |
| `/collection`        | Collection  | Browse all products                      |
| `/product/:productId`| Product     | Product details                          |
| `/cart`              | Cart        | Shopping cart                            |
| `/place-order`       | Place Order | Checkout flow                            |
| `/login`             | Login       | Account access                           |
| `/orders`            | Orders      | Order history                            |
| `/about`             | About       | About the store                          |
| `/contact`           | Contact     | Contact information                      |

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push the branch: `git push origin feature/my-feature`
5. Open a pull request

## License

This project is intended for learning and personal use. No license has been specified yet.
