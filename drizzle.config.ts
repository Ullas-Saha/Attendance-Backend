import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig(
  (() => {
    if (!process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL is not defined in environment variables');
    }
    return {
      out: './drizzle',
      schema: './src/db/schema',
      dialect: 'postgresql',
      dbCredentials: {
        url: process.env.DATABASE_URL,
      },
    };
  })(),
);
