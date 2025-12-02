Backend for Mini Fullstack Site
------------------------------

Setup:
1. Copy .env.example to .env and set MONGO_URL (MongoDB connection string).
2. npm install
3. npm run dev (for development with ts-node-dev)
4. API endpoints:
   GET  /api/content        -> returns site content (creates default if missing)
   POST /api/content/update -> multipart/form-data, field 'bannerImage' for file. Other fields:
      header (JSON string), about (JSON string), footer (JSON string)
The uploads folder will be created automatically when you upload an image.
