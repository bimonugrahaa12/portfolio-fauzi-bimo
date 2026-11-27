-- Supabase Database Schema for Fauzi Bimo Nugroho Portfolio
-- Jalankan script SQL ini di Supabase Dashboard -> SQL Editor

-- 1. Tabel Konsultasi Perizinan & Pelayanan Terpadu
CREATE TABLE IF NOT EXISTS public.consultations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    phone_number TEXT NOT NULL,
    email TEXT,
    business_name TEXT,
    service_type TEXT NOT NULL,
    preferred_date DATE DEFAULT CURRENT_DATE,
    notes TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Row Level Security (RLS) untuk Consultations
ALTER TABLE public.consultations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert consultations" 
ON public.consultations 
FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

CREATE POLICY "Allow authenticated read consultations" 
ON public.consultations 
FOR SELECT 
TO authenticated 
USING (true);


-- 2. Tabel RSVP & Anggota Komunitas Basket Rabu Bahagia
CREATE TABLE IF NOT EXISTS public.basketball_rsvps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    instagram_handle TEXT,
    session_date TEXT NOT NULL,
    position TEXT NOT NULL,
    attendance_status TEXT DEFAULT 'Hadir',
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Row Level Security (RLS) untuk Basketball RSVPs
ALTER TABLE public.basketball_rsvps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert basketball_rsvps" 
ON public.basketball_rsvps 
FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);

CREATE POLICY "Allow public read basketball_rsvps" 
ON public.basketball_rsvps 
FOR SELECT 
TO anon, authenticated 
USING (true);


-- 3. Tabel Buku Tamu & Testimoni
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role_or_business TEXT,
    message TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    is_approved BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read approved testimonials" 
ON public.testimonials 
FOR SELECT 
TO anon, authenticated 
USING (is_approved = true);

CREATE POLICY "Allow public insert testimonials" 
ON public.testimonials 
FOR INSERT 
TO anon, authenticated 
WITH CHECK (true);
