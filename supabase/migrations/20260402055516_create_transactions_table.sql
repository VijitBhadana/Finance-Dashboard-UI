/*
  # Finance Dashboard Schema

  ## Overview
  Creates the core transactions table for the finance dashboard application.

  ## New Tables
  
  ### `transactions`
  - `id` (uuid, primary key) - Unique identifier for each transaction
  - `date` (date) - Date of the transaction
  - `amount` (decimal) - Transaction amount (positive for income, stored as absolute value)
  - `category` (text) - Category of transaction (e.g., Salary, Food, Transport)
  - `type` (text) - Type of transaction: 'income' or 'expense'
  - `description` (text) - Optional description of the transaction
  - `created_at` (timestamptz) - Timestamp when record was created
  - `updated_at` (timestamptz) - Timestamp when record was last updated

  ## Security
  - Enable RLS on transactions table
  - Add policy for all users to read all transactions (simplified for demo)
  - Add policy for all users to insert/update/delete transactions (simplified for demo)
  
  ## Notes
  - For this demo dashboard, we're using simplified RLS policies
  - In production, these would be tied to authenticated users
  - Amount is stored as absolute value, type determines if it's income or expense
*/

CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  date date NOT NULL DEFAULT CURRENT_DATE,
  amount decimal(12, 2) NOT NULL CHECK (amount > 0),
  category text NOT NULL,
  type text NOT NULL CHECK (type IN ('income', 'expense')),
  description text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all to read transactions"
  ON transactions
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow all to insert transactions"
  ON transactions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow all to update transactions"
  ON transactions
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow all to delete transactions"
  ON transactions
  FOR DELETE
  TO anon, authenticated
  USING (true);

-- Create index for faster date-based queries
CREATE INDEX IF NOT EXISTS idx_transactions_date ON transactions(date DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
CREATE INDEX IF NOT EXISTS idx_transactions_category ON transactions(category);

-- Insert sample data for demonstration
INSERT INTO transactions (date, amount, category, type, description) VALUES
  ('2024-03-01', 5000.00, 'Salary', 'income', 'Monthly salary'),
  ('2024-03-02', 1200.00, 'Freelance', 'income', 'Web design project'),
  ('2024-03-03', 850.00, 'Rent', 'expense', 'Monthly rent payment'),
  ('2024-03-04', 120.50, 'Groceries', 'expense', 'Weekly grocery shopping'),
  ('2024-03-05', 45.00, 'Transport', 'expense', 'Gas and parking'),
  ('2024-03-06', 200.00, 'Utilities', 'expense', 'Electricity and water'),
  ('2024-03-07', 85.00, 'Entertainment', 'expense', 'Movie and dinner'),
  ('2024-03-08', 150.00, 'Shopping', 'expense', 'Clothing'),
  ('2024-03-10', 300.00, 'Investment', 'income', 'Dividend payment'),
  ('2024-03-12', 95.00, 'Groceries', 'expense', 'Weekly grocery shopping'),
  ('2024-03-15', 60.00, 'Transport', 'expense', 'Uber rides'),
  ('2024-03-18', 250.00, 'Healthcare', 'expense', 'Doctor visit'),
  ('2024-03-20', 180.00, 'Entertainment', 'expense', 'Concert tickets'),
  ('2024-03-22', 110.00, 'Groceries', 'expense', 'Weekly grocery shopping'),
  ('2024-03-25', 75.00, 'Shopping', 'expense', 'Books'),
  ('2024-03-28', 500.00, 'Freelance', 'income', 'Consulting work'),
  ('2024-04-01', 5000.00, 'Salary', 'income', 'Monthly salary'),
  ('2024-04-02', 850.00, 'Rent', 'expense', 'Monthly rent payment'),
  ('2024-04-03', 130.00, 'Groceries', 'expense', 'Weekly grocery shopping'),
  ('2024-04-04', 55.00, 'Transport', 'expense', 'Gas'),
  ('2024-04-05', 200.00, 'Utilities', 'expense', 'Electricity and water'),
  ('2024-04-08', 95.00, 'Entertainment', 'expense', 'Restaurant'),
  ('2024-04-10', 140.00, 'Shopping', 'expense', 'Electronics accessory'),
  ('2024-04-12', 105.00, 'Groceries', 'expense', 'Weekly grocery shopping'),
  ('2024-04-15', 800.00, 'Freelance', 'income', 'Design project');
