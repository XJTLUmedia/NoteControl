-- Create database
CREATE DATABASE federal_register_db;

-- Connect to the new database
\c federal_register_db;

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Show databases to confirm creation
\l
