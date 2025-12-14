# MongoDB Atlas Connection Setup

## Quick Setup

1. **Create `.env` file** in the `Backend` directory (copy from `.env.example`):
   ```bash
   cd Backend
   cp .env.example .env
   ```

2. **Or manually create `.env`** with the following content:
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://aryan321:aryan321@cluster0.shqkso7.mongodb.net/sweetshop?retryWrites=true&w=majority&appName=Cluster0
   JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-characters-long
   NODE_ENV=development
   ```

3. **Update JWT_SECRET** (important for security):
   - Change `JWT_SECRET` to a strong, random string (at least 32 characters)
   - You can generate one using: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

## Connection String Details

Your MongoDB Atlas connection string:
```
mongodb+srv://aryan321:aryan321@cluster0.shqkso7.mongodb.net/sweetshop?retryWrites=true&w=majority&appName=Cluster0
```

**Components:**
- **Username**: `aryan321`
- **Password**: `aryan321`
- **Cluster**: `cluster0.shqkso7.mongodb.net`
- **Database**: `sweetshop`
- **Connection Options**: `retryWrites=true&w=majority`

## Testing the Connection

1. **Start the backend server**:
   ```bash
   cd Backend
   npm run dev
   ```

2. **You should see**:
   ```
   MongoDB connected successfully
   Database: sweetshop
   Server is running on port 3000
   ```

3. **If connection fails**, check:
   - Your IP address is whitelisted in MongoDB Atlas
   - Network Access settings in MongoDB Atlas dashboard
   - Connection string is correct
   - Internet connection is active

## MongoDB Atlas Network Access

Make sure your IP is whitelisted in MongoDB Atlas:

1. Go to MongoDB Atlas Dashboard
2. Navigate to **Network Access**
3. Click **Add IP Address**
4. Add your current IP or use `0.0.0.0/0` for development (not recommended for production)

## Seed the Database

After connecting, you can seed the database with sample data:

```bash
cd Backend
npm run seed
```

This will create:
- Admin user: `admin@sweetshop.com` / `admin123`
- Regular user: `user@sweetshop.com` / `user123`
- 8 sample sweets

## Troubleshooting

### Connection Timeout
- Check MongoDB Atlas cluster status
- Verify network access settings
- Ensure connection string is correct

### Authentication Failed
- Verify username and password in connection string
- Check database user permissions in MongoDB Atlas

### Database Not Found
- The database `sweetshop` will be created automatically on first connection
- Or create it manually in MongoDB Atlas dashboard

