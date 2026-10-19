# Shorty

> A clean, full-stack URL shortener built with Express, TypeScript, MongoDB, and EJS.

Shorty turns long URLs into compact shareable links, tracks visits, and provides role-aware dashboards for normal users and administrators.

![TypeScript](https://img.shields.io/badge/TypeScript-5%2B-3178C6?logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![License](https://img.shields.io/badge/license-ISC-blue)

## Features

- Create short URLs with collision-resistant IDs using `nanoid`
- Redirect visitors from a short ID to the original URL
- Track click history and display click counts directly in the dashboard
- JWT-based authentication stored in cookies
- Password hashing with `bcrypt`
- Normal-user and admin roles
- Admin dashboard showing all shortened links
- Responsive EJS frontend for login, signup, user, and admin pages
- Global request limiting and authentication rate limiting
- TypeScript build output for production

## Tech stack

| Layer | Technology |
| --- | --- |
| Server | Node.js, Express 5 |
| Language | TypeScript |
| Database | MongoDB with Mongoose |
| Templates | EJS |
| Authentication | JSON Web Tokens, cookie-parser |
| Passwords | bcrypt |
| IDs | nanoid |
| Protection | express-rate-limit |

## Project structure

```text
src/
├── controllers/       Request handlers
├── middlewares/       Authentication and rate limiting
├── models/            Mongoose schemas
├── routes/            Express route definitions
├── service/           Authentication and password services
├── types/             Express type extensions
├── views/             EJS pages
├── connection.ts      MongoDB connection
└── index.ts           Application entry point
```

## Requirements

- Node.js 18 or newer
- npm
- MongoDB running locally or a reachable MongoDB instance

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
JWT_SECRET=replace-this-with-a-long-random-secret
NODE_ENV=development
```

Never commit `.env` to source control. In production, use a strong secret and HTTPS.

### 3. Start MongoDB

The default local connection is:

```text
mongodb://127.0.0.1:27017/short-url
```

On macOS with Homebrew:

```bash
brew services start mongodb-community
```

Check the connection with:

```bash
mongosh
```

### 4. Run the application

Development mode with automatic reload:

```bash
npm run dev
```

Build and run the compiled application:

```bash
npm run build
npm start
```

Open [http://localhost:8001/login](http://localhost:8001/login).

## Application routes

| Method | Route | Purpose | Access |
| --- | --- | --- | --- |
| `GET` | `/login` | Login page | Public |
| `GET` | `/signup` | Signup page | Public |
| `POST` | `/user/login` | Authenticate a user | Public |
| `POST` | `/user/signup` | Create a user | Public |
| `GET` | `/` | User dashboard | Normal user or admin |
| `POST` | `/url` | Create a short URL | Normal user or admin |
| `GET` | `/:shortId` | Redirect to the saved URL | Public |
| `GET` | `/admin` | View all users’ links | Admin only |

## Authentication flow

```text
Login form
   ↓
POST /user/login
   ↓
Find user by email
   ↓
Compare password with bcrypt
   ↓
Sign a JWT containing the user ID and role
   ↓
Store JWT in the token cookie
   ↓
Authentication middleware verifies JWT
   ↓
Fetch the current user from MongoDB
   ↓
Attach the user document to req.user
```

The password stored in MongoDB should always be a bcrypt hash, never the original password.

## MongoDB models

### User

```text
name
email
password
role: NORMAL | ADMIN
createdAt
updatedAt
```

### URL

```text
shortId
redirectUrl
createdBy
numberOfClicks
visitHistory
createdAt
updatedAt
```

## Troubleshooting

### `Operation users.insertOne() buffering timed out`

MongoDB was not connected when the application attempted to create a user. Confirm that MongoDB is running and that the connection URL is correct:

```bash
mongosh
```

Then restart the application.

### Login redirects repeatedly to `/login`

Check that:

- `cookie-parser` is registered before the routes.
- The application reads the same cookie name that login writes: `token`.
- `/login` is not protected by `restrictTo()`.
- `JWT_SECRET` exists in `.env`.

### Admin button does not appear

The logged-in user must have this exact database role:

```text
ADMIN
```

The frontend displays the admin link only when `user.role === "ADMIN"`.

## Available scripts

```bash
npm run dev     # Start TypeScript development server
npm run build   # Compile src/ into dist/
npm start       # Run compiled application
```

## Security notes

For production, also configure:

- `httpOnly`, `sameSite`, and HTTPS cookie settings
- CSRF protection for cookie-authenticated state-changing requests
- Server-side input validation
- A strong, private `JWT_SECRET`
- MongoDB authentication and network restrictions
- Secure headers such as Helmet
- Separate rate limits for login and signup

## License

This project is licensed under the ISC License.
