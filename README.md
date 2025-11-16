# Tuition Invoicing System

A complete Next.js 16 + Supabase invoicing system for managing students and invoices at a private tuition center.

## Features

- **Authentication**: Secure login system with username/password and 24-hour session storage
- **Student Management**: Create, read, update, and delete student records
- **Invoice Management**: Generate invoices with automatic receipt number generation
- **PDF Generation**: Professional invoice PDFs with Myanmar Kyat (MMK) currency formatting
- **Settings**: Configure tuition center information, logo, and payment methods
- **Modern UI**: Built with shadcn/ui components and TailwindCSS
- **Smart Forms**: Searchable student selector with auto-suggest and calendar date picker

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **React**: React 19
- **Database**: Supabase (PostgreSQL)
- **UI**: shadcn/ui + TailwindCSS v4
- **Forms**: React Hook Form + Zod v4 validation
- **PDF**: @react-pdf/renderer
- **Icons**: Lucide React

## Screenshots

### Previews

<div align="center">
  <img src="readme-images/1-Login.jpg" alt="Login Page" width="300"/>
  <p><strong>1. Login Page</strong></p>
</div>

<div align="center">
  <img src="readme-images/2-HomePage.jpg" alt="Home Page" width="300"/>
  <p><strong>2. Home Page</strong></p>
</div>

<div align="center">
  <img src="readme-images/3-StudentPage.jpg" alt="Student Page" width="300"/>
  <p><strong>3. Student Page</strong></p>
</div>

<div align="center">
  <img src="readme-images/4-CreateNewStudent.jpg" alt="Create New Student" width="300"/>
  <p><strong>4. Create New Student</strong></p>
</div>

<div align="center">
  <img src="readme-images/5-InvoicePage.jpg" alt="Invoice Page" width="300"/>
  <p><strong>5. Invoice Page</strong></p>
</div>

<div align="center">
  <img src="readme-images/6-InvoicePDF.jpg" alt="Invoice PDF" width="300"/>
  <p><strong>6. Invoice PDF</strong></p>
</div>

<div align="center">
  <img src="readme-images/7-SettingPage.jpg" alt="Settings Page" width="300"/>
  <p><strong>7. Settings Page</strong></p>
</div>

<div align="center">
  <img src="readme-images/8-SettingPage2.jpg" alt="Settings Page 2" width="300"/>
  <p><strong>8. Settings Page 2</strong></p>
</div>

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the SQL from `supabase/schema.sql`
3. If you're upgrading an existing database, also run `supabase/migration_add_student_id.sql` to add the `student_id` column
4. Create a storage bucket named `logos` for logo uploads:
   - Go to Storage in Supabase dashboard
   - Create a new bucket called `logos`
   - Set it to public if you want public access to logos

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Authentication credentials
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your_secure_password_here
```

You can find the Supabase values in your Supabase project settings under API. Set a strong password for `ADMIN_PASSWORD` to protect your invoicing system.

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You'll be redirected to the login page where you can enter your credentials from `.env.local`.

## Project Structure

```
/app
  /login             # Authentication page
  /students          # Student management pages
  /invoices          # Invoice management pages
  /settings          # Settings page
  /api
    /auth            # Authentication API routes
    /students        # Student API routes
    /invoices        # Invoice API routes
    /settings        # Settings API routes
/components
  /ui                # shadcn/ui components
  Navigation.tsx     # Navigation bar with logout
  StudentForm.tsx    # Student form component
  InvoiceForm.tsx    # Invoice form with smart selectors
  InvoicePDF.tsx     # Professional PDF generation
  SettingsForm.tsx   # Settings form component
/lib
  /supabase          # Supabase client configuration
  /actions           # Server actions for CRUD operations
  /utils             # Utility functions (currency formatting)
  types.ts           # TypeScript type definitions
/supabase
  schema.sql         # Database schema
/proxy.ts            # Authentication middleware (Next.js 16+)
```

## Database Schema

### Students Table
- id (uuid)
- student_id (text, optional) - Custom student identifier
- name (text)
- address (text)
- grade (text)
- parent_name (text)
- contact_numbers (text[])
- remark (text)
- created_at (timestamp)

### Invoices Table
- id (uuid)
- student_id (uuid, foreign key)
- subjects (text[])
- month (text)
- amount (numeric)
- payment_date (date)
- payment_method (text)
- received_by (text)
- receipt_number (text)
- created_at (timestamp)

### Settings Table
- id (uuid)
- logo_url (text)
- tuition_name (text)
- tuition_address (text)
- phone_number (text)
- facebook_link (text)
- email (text)
- payment_methods (text[])
- recipients (text[])

## Usage

### Login

1. Open [http://localhost:3000](http://localhost:3000)
2. You'll be redirected to `/login`
3. Enter credentials from your `.env.local` file
4. Session is stored in browser for 24 hours
5. Click "Logout" in the navigation bar to end your session

### Managing Students

1. Navigate to `/students`
2. Click "New Student" to create a student
3. Fill in the student information (optional Student ID, name, grade, contact, etc.)
4. Edit or delete students from the list page

### Creating Invoices

1. Navigate to `/invoices`
2. Click "New Invoice"
3. Use the searchable combobox to select a student (shows "Name - Grade")
4. Select subjects (multiple selection supported)
5. Enter amount in Myanmar Kyat (MMK)
6. Choose payment date using the calendar picker
7. Select payment method and recipient (populated from Settings)
8. Receipt number is automatically generated in format `RECDDMMYYYYHHmm` using Myanmar timezone (UTC+6:30)
9. View the invoice and download as professional PDF

### Configuring Settings

1. Navigate to `/settings`
2. Enter tuition name
3. Upload a logo (stored in Supabase Storage)
4. Enter tuition center contact information
5. Add payment methods (comma-separated)
6. Add recipients (comma-separated)
7. Save settings

## API Routes

The project includes both server actions and API routes:

### Authentication
- `POST /api/auth/login` - Authenticate user with username/password
- `POST /api/auth/logout` - Clear authentication session

### Students
- `GET/POST /api/students` - List and create students
- `GET/PUT/DELETE /api/students/[id]` - Get, update, delete student

### Invoices
- `GET/POST /api/invoices` - List and create invoices
- `GET/PUT/DELETE /api/invoices/[id]` - Get, update, delete invoice

### Settings
- `GET/PUT /api/settings` - Get and update settings

## Notes

- **Authentication**: All routes are protected by middleware except `/login` and API routes
- **Session**: Login sessions are stored in browser cookies for 24 hours
- **Receipt Numbers**: Automatically generated in format `RECDDMMYYYYHHmm` using Myanmar timezone (UTC+6:30) (e.g., `REC15112025847`)
- **Student ID**: Optional custom identifier field for students (e.g., enrollment number)
- **Currency**: All amounts are formatted in Myanmar Kyat (MMK) with "Ks" suffix
- **Logo Uploads**: Require a Supabase Storage bucket named `logos` (must be public)
- **Row Level Security**: RLS is disabled on database tables for simplicity (see `SETUP.md` for details)
- **Forms**: All forms use Zod validation for type safety
- **Server Actions**: Used for form submissions (faster than API routes)
- **API Routes**: Available for external integrations
- **PDF Design**: Professional invoice layout with blue color scheme and proper spacing