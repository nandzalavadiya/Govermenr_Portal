# DailyRank: દિવસ 1 સેટઅપ

## 1. Supabase

1. supabase.com પર નવો project બનાવો.
   Password:-GovPre@1100

2. SQL Editor માં `database.sql` નું આખું લખાણ paste કરી Run દબાવો.
3. Authentication > Emails > SMTP Settings માં custom SMTP ચાલુ કરો:
   - Host: smtp.gmail.com, Port: 465
   - Username અને Sender email: તમારું પ્રોજેક્ટ Gmail
   - Password: Gmail App Password
4. Authentication > Emails > Templates > "Confirm signup" માં લખાણમાં આ ઉમેરો: `Your OTP is {{ .Token }}`

## 2. GitHub

નવો repository બનાવો. "uploading an existing file" પર ક્લિક કરી zip ખોલ્યા પછીની બધી ફાઇલો અને ફોલ્ડર drag કરો.

## 3. Vercel

1. vercel.com પર GitHub થી login કરી repository import કરો.
2. Environment Variables ઉમેરો (કિંમત Supabase ના API settings માંથી):
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon / publishable key (secret કે service_role key નહીં)
3. Deploy દબાવો.

## 4. ટેસ્ટ

- Register > ઇમેઇલમાં OTP > Verify > Welcome દેખાવું જોઈએ.
- Log out કરીને ફરી Login કરો.

## તમને Admin બનાવવા

Register કર્યા પછી SQL Editor માં (તમારો ઇમેઇલ લખી) ચલાવો:
`update public.profiles set role='admin' where id=(select id from auth.users where email='you@example.com');`
