import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './config/schema.js',
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_sjQAbUF01cxW@ep-odd-union-ae8isqrb.c-2.us-east-2.aws.neon.tech/ai-room-redesign?sslmode=require&channel_binding=require',
  },
});
