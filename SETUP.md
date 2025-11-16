# Quick Setup Guide

## Prerequisites

1. Node.js 18+ installed
2. A Supabase account (free tier works)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be fully provisioned

### 3. Set Up Database

1. In Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy and paste the entire contents of `supabase/schema.sql`
4. Click **Run** to execute the SQL

### 4. Create Storage Bucket for Logos

1. In Supabase dashboard, go to **Storage**
2. Click **New bucket**
3. Name it: `logos`
4. Make it **Public** (toggle "Public bucket" ON)
5. Click **Create bucket**

### 4.5. Disable Row Level Security (RLS)

Since this is a simple internal app without authentication, disable RLS:

**A. Disable RLS on Database Tables (via SQL):**

1. Go to **SQL Editor** in Supabase
2. Click **New Query**
3. Run this SQL:

```sql
ALTER TABLE students DISABLE ROW LEVEL SECURITY;
ALTER TABLE invoices DISABLE ROW LEVEL SECURITY;
ALTER TABLE settings DISABLE ROW LEVEL SECURITY;
```

**B. Configure Storage Bucket Policies (via UI):**

1. In Supabase dashboard, go to **Storage**
2. Click on the **logos** bucket
3. Click the **Policies** tab (or Configuration)
4. Click **New Policy** (or Add Policy)
5. Create a policy with these settings:
   - **Name**: "Allow public access to logos"
   - **Allowed operations**: Select ALL (INSERT, SELECT, UPDATE, DELETE)
   - **Policy definition**: Choose "For all users" or enter `true` as the policy expression
   - OR simply toggle **"Public access"** to ON
6. Click **Save** or **Create policy**

**Alternative simpler approach:**
- When creating the bucket, make sure you toggled **"Public bucket"** to ON
- This automatically allows all operations without needing custom policies

### 5. Configure Environment Variables

1. In Supabase dashboard, go to **Settings** → **API** → **API Keys** tab
2. Copy your **Project URL** (found at the top of the API settings page or in Project Settings → General)
3. Copy your **Publishable key** (the key that starts with `sb_publishable_...`)
4. Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_your-key-here

# Authentication credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password_here
```

**Note:** 
- Even though the variable is named `ANON_KEY`, use the **Publishable key** value from Supabase. The variable name is just a convention.
- Set a strong password for `ADMIN_PASSWORD` to protect your invoicing system

### 6. Run the Application

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## First Steps

1. **Configure Settings**: Go to `/settings` and add your tuition center information
2. **Add Students**: Go to `/students` and create your first student
3. **Create Invoice**: Go to `/invoices` and create an invoice for a student

## Troubleshooting

### "Missing Supabase environment variables"
- Make sure `.env.local` exists and has the correct values
- Restart the dev server after creating/updating `.env.local`

### Logo upload fails
- Make sure the `logos` storage bucket exists in Supabase
- Check that the bucket is set to public (or configure RLS policies)

### Database errors
- Verify the SQL schema was executed successfully
- Check Supabase dashboard → Database → Tables to see if tables exist

## Next Steps

- Customize the PDF template in `components/InvoicePDF.tsx`
- Add authentication if needed
- Configure Row Level Security (RLS) policies in Supabase for production
- Set up email notifications (optional)

