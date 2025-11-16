-- STUDENTS
create table students (
  id uuid primary key default gen_random_uuid(),
  student_id text,
  name text not null,
  address text,
  grade text,
  parent_name text,
  contact_numbers text[] default '{}',
  remark text,
  created_at timestamp default now()
);

-- INVOICES
create table invoices (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id) on delete cascade,
  subjects text[] default '{}',
  month text not null,
  amount numeric not null,
  payment_date date,
  payment_method text,
  received_by text,
  receipt_number text,
  created_at timestamp default now()
);

-- SETTINGS (for logo + contact info + payment methods + recipients)
create table settings (
  id uuid primary key default gen_random_uuid(),
  logo_url text,
  tuition_name text,
  tuition_address text,
  phone_number text,
  facebook_link text,
  email text,
  payment_methods text[] default '{}',
  recipients text[] default '{}'
);

-- Disable Row Level Security for this simple app
-- (Enable RLS and create policies if you add authentication later)
ALTER TABLE students DISABLE ROW LEVEL SECURITY;
ALTER TABLE invoices DISABLE ROW LEVEL SECURITY;
ALTER TABLE settings DISABLE ROW LEVEL SECURITY;

-- Insert default settings row
insert into settings (id) values (gen_random_uuid());

