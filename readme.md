# 💸 SplitMoney – Expense Sharing Backend (Splitwise Clone)

SplitMoney is a backend system built using **Node.js, Express, and MongoDB** that allows users to create groups, add shared expenses, track balances, and automatically simplify dues just like Splitwise.

---

## 🚀 Features

- User creation with validation  
- Group creation & member management  
- Add shared expenses  
- Supported split types:
  - Equal Split  
  - Exact Amount Split  
  - Percentage Split  
- Real-time balance simplification  
- Reverse debt collapsing  
- MongoDB persistent storage  
- Input validation using `express-validator`  
- JWT based authentication  
- Environment variable support using `.env`  
- Nodemon enabled development  

---

## 🛠 Tech Stack

| Layer       | Technology |
|------------|------------|
| Backend    | Node.js, Express |
| Database   | MongoDB, Mongoose |
| Validation | express-validator |
| Auth       | JWT |
| Dev Tools  | Nodemon |

---

## 📁 Folder Structure


```text
expense-tracker/
│
├── .env
├── .gitignore
├── package.json
├── README.md
└── src/
├── app.js
├── config/
│ └── db.js
├── models/
│ ├── User.js
│ ├── Group.js
│ ├── Expense.js
│ └── Balance.js
├── services/
│ └── balanceService.js
└── routes/
├── userRoutes.js
├── groupRoutes.js
└── expenseRoutes.js
```
---

## ⚙ Environment Variables

Create a `.env` file in the project root:



PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/expense_tracker
JWT_SECRET=splitmoney_super_secret


---

## ⚙ Setup Instructions

### 1️⃣ Install dependencies

```bash
npm install

2️⃣ Start MongoDB

Ensure MongoDB is running locally.

3️⃣ Run Server
npm run dev


Server will start at:

http://localhost:3000

📌 API Endpoints
➤ Create User

POST /users

{ "name":"A", "email":"a@test.com" }

➤ Create Group

POST /groups

{
  "name":"Goa Trip",
  "createdBy":"USER_ID",
  "members":["USER_ID","USER_ID2"]
}

➤ Add Expense

POST /groups/:groupId/expense

{
  "paidBy":"USER_ID",
  "totalAmount":1200,
  "splits":[
    {"userId":"USER_ID","amount":300},
    {"userId":"USER_ID2","amount":400}
  ]
}

🔄 Balance Simplification Logic

All balances are stored in net simplified form.

Reverse debts are collapsed instantly.

Always maintains minimal settlement graph.

🔐 Input Validation

All endpoints validate incoming data using express-validator.

🧪 Testing

You can test APIs using Postman or PowerShell Invoke-RestMethod.

🎯 Learning Outcomes

Backend architecture design

MongoDB schema modeling

REST API development

Debt simplification algorithm

Secure environment configuration

👨‍💻 Author

Himanshu Priyam
SplitMoney – Backend Engineering Project
➤ Create Group
POST /groups

{
  "name":"Goa Trip",
  "createdBy":"USER_ID",
  "members":["USER_ID","USER_ID2"]
}
➤ Add Expense
POST /groups/:groupId/expense

{
  "paidBy":"USER_ID",
  "totalAmount":1200,
  "splits":[
    {"userId":"USER_ID","amount":300},
    {"userId":"USER_ID2","amount":400}
  ]
}
🔄 Balance Simplification Logic
All balances are stored in net simplified form.

Reverse debts are collapsed instantly.

Always maintains minimal settlement graph.

🔐 Input Validation
All endpoints validate incoming data using express-validator.
🧪 Testing

You can test APIs using Postman or PowerShell Invoke-RestMethod.

🎯 Learning Outcomes

Backend architecture design

MongoDB schema modeling

REST API development

Debt simplification algorithm

Secure environment configuration

👨‍💻 Author

Himanshu Priyam
SplitMoney – Backend Engineering Project



