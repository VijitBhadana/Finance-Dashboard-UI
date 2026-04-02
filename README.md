
 Finance Dashboard UI
 Overview
This project is a Finance Dashboard UI built to visualize and manage financial data in a clean and interactive way.
It demonstrates frontend development skills including UI design, state management, and data visualization.
The application allows users to:
•	View financial summaries
•	Explore transactions
•	Analyze spending patterns
•	Switch roles (Viewer/Admin) to simulate permissions
________________________________________
🚀 Tech Stack
•	Frontend: React + TypeScript (Vite)
•	Styling: Tailwind CSS
•	State Management: Context API
•	Backend (Optional): Supabase
•	Charts: (e.g., Chart.js / Recharts)
________________________________________
📂 Project Structure
UI-FINANCE-2/
│
├── src/
│   ├── components/
│   │   ├── BalanceTrendChart.tsx      # Time-based financial chart
│   │   ├── Dashboard.tsx              # Main dashboard layout
│   │   ├── Header.tsx                 # Top navigation / role switch
│   │   ├── Insights.tsx               # Insights & analytics section
│   │   ├── SpendingBreakdownChart.tsx # Category-wise spending chart
│   │   ├── SummaryCard.tsx            # Balance / Income / Expense cards
│   │   ├── TransactionList.tsx        # Transactions table/list
│   │   └── TransactionModal.tsx       # Add/Edit transaction modal
│   │
│   ├── context/
│   │   └── AppContext.tsx             # Global state (transactions, role, filters)
│   │
│   ├── lib/
│   │   ├── supabase.ts                # Supabase client setup
│   │   └── database.types.ts          # DB types (TypeScript)
│   │
│   ├── App.tsx                        # Root component
│   ├── main.tsx                       # App entry point
│   ├── index.css                      # Global styles
│   └── vite-env.d.ts
│
├── supabase/
│   └── migrations/
│       └── create_transactions...     # DB schema migration
│
├── .env                               # Environment variables
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md

________________________________________
✨ Features
1. 📊 Dashboard Overview
•	Total Balance, Income, Expenses cards
•	Time-based visualization (balance trends)
•	Category-based spending chart
2. 💳 Transactions Section
•	Transaction list with:
o	Date
o	Amount
o	Category
o	Type (Income/Expense)
•	Features:
o	Search / Filter
o	Sorting
3. 🔐 Role-Based UI (Simulated)
•	Viewer: Can only view data
•	Admin: Can add/edit transactions
•	Role switching via UI toggle
4. 📈 Insights Section
•	Highest spending category
•	Monthly comparison
•	Key financial observations
5. 🧠 State Management
Managed using Context API:
•	Transactions
•	Filters
•	User Role
________________________________________
⚙️ Setup Instructions
1. Clone Repository
git clone <your-repo-link>
cd finance-dashboard
2. Install Dependencies
npm install
3. Setup Environment Variables
Create a .env file:
VITE_SUPABASE_URL=https://ivtkzykafdvdlolibuqc.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml2dGt6eWthZmR2ZGxvbGlidXFjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxMDQzMzAsImV4cCI6MjA5MDY4MDMzMH0.33KKcfj2F0Fir5Vn4ZuSO-d57T-dR8ATxuF01qpIufI
4. Run Project
npm run dev
________________________________________
🌐 Supabase Integration
This project uses Supabase for storing and managing transaction data.
Note:
Supabase is used for demonstration purposes. The app can also work with mock/static data if backend is unavailable.
Database schema can be found in:
supabase/migrations/
________________________________________
🎨 Design Approach
•	Clean and minimal UI
•	Focus on usability and readability
•	Responsive design across devices
•	Clear data visualization
________________________________________
 Assumptions
•	Supabase used for demo backend
•	RBAC simulated on frontend only
•	No complex authentication implemented
________________________________________
📎 Conclusion
This project demonstrates how financial data can be effectively visualized and managed using modern frontend technologies, with a strong focus on simplicity, clarity, and usability.
________________________________________

