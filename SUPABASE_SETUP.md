# Supabase Setup Instructions for New Jeans Wala

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in the details:
   - **Project Name**: new-jeans-wala
   - **Database Password**: Create a strong password (save it!)
   - **Region**: Choose the closest to your location
5. Click "Create new project" and wait for it to finish

## Step 2: Set Up the Database Schema

1. In your Supabase project dashboard, go to the **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy the entire contents of the `/supabase-schema.sql` file
4. Paste it into the SQL editor
5. Click "Run" to execute the schema
6. You should see a success message

This will create:
- ✅ `products` table with all necessary columns
- ✅ Row Level Security (RLS) policies for secure access
- ✅ Storage bucket for product images
- ✅ Proper indexes for performance

## Step 3: Get Your API Credentials

1. In your Supabase dashboard, go to **Settings** → **API** (left sidebar)
2. You'll find two important values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (a long string starting with `eyJ...`)
3. Copy both of these

## Step 4: Add Environment Variables

Create a `.env` file in the root of your project and add:

```env
VITE_SUPABASE_URL=your_project_url_here
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

Replace the values with your actual credentials from Step 3.

**Important**: Add `.env` to your `.gitignore` file to keep credentials secure!

## Step 5: Create an Admin User

1. In Supabase dashboard, go to **Authentication** → **Users**
2. Click "Add user" → "Create new user"
3. Enter:
   - **Email**: admin@newjeanswala.com (or your preferred email)
   - **Password**: Create a strong password (you'll use this to log in to the admin panel)
4. Click "Create user"
5. ✅ This user can now log in to your admin panel!

## Step 6: Test the Connection

1. Restart your development server (if running)
2. The website should now connect to Supabase
3. Log in to the admin panel with the credentials you created in Step 5
4. Try adding a product - it should save to your database!

## Step 7: Upload Existing Products (Optional)

If you want to migrate your existing mock products to Supabase:

1. Go to **SQL Editor** in Supabase
2. Run INSERT statements for your products, or
3. Use the admin panel to manually add products

## Troubleshooting

**Issue**: "Supabase credentials not found" warning
- **Fix**: Make sure your `.env` file exists and has the correct variable names

**Issue**: Can't log in to admin panel
- **Fix**: Make sure you created an admin user in Step 5

**Issue**: Can't add/edit products
- **Fix**: Make sure you're logged in with an authenticated user

## Storage Setup (For Product Images)

The schema automatically creates a `product-images` bucket. To use it:

1. Go to **Storage** in Supabase dashboard
2. You should see the `product-images` bucket
3. Make it public (if not already)
4. Upload images through the admin panel interface

## Security Notes

- ✅ Products are readable by everyone (public website)
- ✅ Only authenticated admin users can add/edit/delete products
- ✅ Row Level Security (RLS) is enabled for data protection
- ✅ Storage bucket is public for product images only

## Need Help?

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Discord Community](https://discord.supabase.com)
