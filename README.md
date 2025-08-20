# Supabase User CRUD API

This is a simple **Express.js API** for managing users with **Supabase** as the database. It supports **Create, Read, Update, and Delete (CRUD)** operations.

---

## Features

- Add a new user (`name`, `email`, `password`)  
- Fetch all users  
- Fetch a single user by ID  
- Update user details  
- Delete a user  
- Uses Supabase for database operations  
- Fully written in ES6 with `async/await` and proper error handling  

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/sajibhub/supabase.git
cd supabase
```

##  Install dependencies:
``` npm install
npm install
```

## Create a .env file in the root directory with your Supabase credentials:
```
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_or_service_role_key
PORT=5000
```
## Start the server:
```
node app.js
```
Server will run at http://localhost:9090.
```
| Method | Endpoint           | Description             | Body / Params                  |
| ------ | ------------------ | ----------------------- | ------------------------------ |
| POST   | `/user/create`     | Create a new user       | `name`, `email`, `password`    |
| GET    | `/user/read`       | Get all users           | -                              |
| GET    | `/user/read/:id`   | Get a single user by ID | `id` in params                 |
| PUT    | `/user/update/:id` | Update a user's name    | `id` in params, `name` in body |
| DELETE | `/user/delete/:id` | Delete a user           | `id` in params                 |
```

## Example Requests
### Create User
```
POST /api/v1/user/create
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

### Get All Users
```
GET /api/v1/user/read
```
### Get User By ID
```
GET /api/v1/user/read/12345
```

### Update User
```
PUT /api/v1/user/update/12345
Content-Type: application/json

{
  "name": "John Smith"
}
```
### Delete User
```
DELETE /api/v1/user/delete/12345
```

# Project Structure
```
supabase/
│
├─ controllers/
│   └─ usersController.js       # All user CRUD logic
│
├─ routes/
│   └─ userRouter.js            # User routes
│
├─ app.js                       # Express server & Supabase client setup
├─ package.json
└─ README.md
```