# Installation Guide

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Git
- OpenAI API key (free tier available)

## Setup Steps

### 1. Clone Repository

```bash
git clone https://github.com/luffydm11/ai-map-price-app.git
cd ai-map-price-app
```

### 2. Install Dependencies

Install all dependencies at once:

```bash
npm run install-all
```

Or install separately:

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..
```

### 3. Environment Variables

#### Backend Configuration

Create `backend/.env`:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` with:

```
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=your_openai_api_key
CORS_ORIGIN=http://localhost:3000
```

#### Frontend Configuration

Create `frontend/.env`:

```bash
cd frontend
cat > .env << EOF
REACT_APP_BACKEND_URL=http://localhost:5000
EOF
```

### 4. Get API Keys

#### OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Create a new API key
3. Copy it to your `backend/.env`

**Note:** The free trial includes $5 in credits for 3 months.

### 5. Run the Application

#### Development Mode (Both Frontend & Backend)

```bash
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

#### Run Frontend Only

```bash
npm run frontend
```

#### Run Backend Only

```bash
npm run backend
```

### 6. Access the Application

Open your browser and navigate to: **http://localhost:3000**

## Troubleshooting

### Port Already in Use

If port 3000 or 5000 is already in use:

```bash
# Change backend port
echo "PORT=5001" >> backend/.env

# Update frontend to use new port
echo "REACT_APP_BACKEND_URL=http://localhost:5001" >> frontend/.env
```

### OpenAI API Errors

- Verify your API key is correct
- Check you have API quota remaining
- Ensure the key is not revoked

### CORS Errors

Make sure `CORS_ORIGIN` in `backend/.env` matches your frontend URL.

### Dependencies Issues

Clear node_modules and reinstall:

```bash
rm -rf node_modules frontend/node_modules backend/node_modules
npm run install-all
```

## Production Deployment

### Build Frontend

```bash
cd frontend
npm run build
```

This creates an optimized build in `frontend/build/`

### Deploy Backend

Deploy `backend/` to your preferred hosting (Heroku, AWS, etc.)

### Environment Variables for Production

Set these on your production server:

```
NODE_ENV=production
OPENAI_API_KEY=your_key
CORS_ORIGIN=your_production_domain
DATABASE_URL=your_production_database
```

## Next Steps

1. Customize pricing algorithms in `backend/services/priceService.js`
2. Connect to real database (MongoDB/PostgreSQL)
3. Add authentication
4. Implement property search and filters
5. Add user reviews and ratings

## Support

For issues or questions, create an issue on GitHub.
