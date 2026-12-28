# Smart Profile

## Run panrathu eppadi
1. Node.js 20+ install pannunga.
2. supabase.com la puthu project. SQL Editor la `supabase/schema.sql` ah paste panni Run.
3. Authentication: "Confirm email" ON. URL Configuration la Site URL `http://localhost:5173`, Redirect URLs la `http://localhost:5173/**`.
4. `.env.example` ah `.env` nu copy panni, Project URL um anon (publishable) key um podunga. service_role key podaadheenga.
5. `npm install` apparam `npm run dev`.

## Online podurathu
Vercel la upload panni, antha rendu env variables um podunga. Supabase URL Configuration la live address ah serunga.

## Innum seiyaathathu
Admin panel, Google login, WhatsApp link preview (server function), AI/OCR CV reading (ippa simple text matching), background remove, account muzhusa delete (ippa profile mattum), pazhaya photos delete, version 2 features.
