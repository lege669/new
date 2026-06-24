-- ====================================================================
-- DATABASE_SCHEMA.sql
-- Relational Database Architecture: PostgreSQL & MySQL Compatible
-- Enterprise Portfolio of Legese Tsegaye
-- Generated on: 2026-06-08 (UTC+3)
-- ====================================================================

-- --------------------------------------------------------------------
-- 1. EXTENSIONS & TRIGGERS CONFIGURATION (PostgreSQL Specific)
-- --------------------------------------------------------------------
-- Enable uuid-ossp for cryptographic identifiers if required
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Define high-precision automatic update trigger function for modified timestamps
CREATE OR REPLACE FUNCTION update_modified_timestamp_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- --------------------------------------------------------------------
-- 2. SCHEMA AND DICTIONARY DEFINITIONS 
-- --------------------------------------------------------------------

-- TABLE: users (Role-Based Control Administration Panel)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(256) NOT NULL, -- Storage capacity tailored for modern hashes (SHA-256 hex / bcrypt)
    role VARCHAR(50) DEFAULT 'staff' NOT NULL, -- 'admin', 'editor', 'staff'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- CREATE INDEX indices for fast administration auth queries
CREATE INDEX idx_users_email ON users(email);

CREATE TRIGGER update_users_modtime 
    BEFORE UPDATE ON users 
    FOR EACH ROW EXECUTE FUNCTION update_modified_timestamp_column();


-- TABLE: services (Exposed Service Offerings Catalogue)
CREATE TABLE services (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Note: Subservices can be stored in metadata format (JSONB) or via structural relations if expanded.
-- For standard high performance layouts:
ALTER TABLE services ADD COLUMN subservices JSONB DEFAULT '[]'::jsonb;


-- TABLE: projects (Engineering and Full-Stack Portfolio Items)
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    image TEXT NOT NULL, -- Image CDN link/URL
    category VARCHAR(100) NOT NULL, -- 'Full-Stack Development', 'Website Development', 'IoT Development'
    technologies VARCHAR(100)[] NOT NULL, -- PostgreSQL Array mapping or JSON array notation
    github_url VARCHAR(500) DEFAULT '' NOT NULL,
    demo_url VARCHAR(500) DEFAULT '' NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_projects_category ON projects(category);

CREATE TRIGGER update_projects_modtime
    BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_modified_timestamp_column();


-- TABLE: testimonials (Client Social Proof and Peer Reviews)
CREATE TABLE testimonials (
    id SERIAL PRIMARY KEY,
    client_name VARCHAR(150) NOT NULL,
    company VARCHAR(150) NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
    comment TEXT NOT NULL,
    image TEXT NOT NULL, -- Client photo/avatar CDN link
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);


-- TABLE: blog_posts (Dynamic CMS System Article Posts)
CREATE TABLE blog_posts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    slug VARCHAR(300) UNIQUE NOT NULL,
    content TEXT NOT NULL, -- Rich Markdown, HTML or plain text strings
    image TEXT NOT NULL, -- Hero image link
    category VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_category ON blog_posts(category);

CREATE TRIGGER update_blog_posts_modtime
    BEFORE UPDATE ON blog_posts
    FOR EACH ROW EXECUTE FUNCTION update_modified_timestamp_column();


-- TABLE: contact_messages (Visitor Communications & Lead Capturing)
CREATE TABLE contact_messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    subject VARCHAR(200) DEFAULT 'No Subject' NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'unread' NOT NULL, -- 'unread', 'read', 'archived'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_contact_messages_status ON contact_messages(status);

CREATE TRIGGER update_contact_messages_modtime
    BEFORE UPDATE ON contact_messages
    FOR EACH ROW EXECUTE FUNCTION update_modified_timestamp_column();


-- TABLE: alerts (Micro-notice bulletins published in top layout bar)
CREATE TABLE alerts (
    id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'info' NOT NULL, -- 'info', 'warning', 'danger'
    active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- --------------------------------------------------------------------
-- 3. TRANSITIONAL PRE-INSTALLED DATA SEEDS (BOOTSTRAPPING)
-- --------------------------------------------------------------------

INSERT INTO users (name, email, password, role) VALUES 
('Legese Tsegaye', 'legesetsegaye41@gmail.com', '7d56637e19d7d3d2ee98858ec35ff431baaff70dfd430485609ca03e0cd58117', 'admin'); -- Default Hash of: legesepass2026

INSERT INTO services (title, description, subservices) VALUES
('Full-Stack Development', 'Creating highly robust, secured, and scalable business tools.', '["Web Applications", "Business Systems", "SaaS Platforms", "ERP Systems"]'::jsonb),
('Website Development', 'Designing high-performance promotional sites and interactive stores.', '["Company Websites", "E-Commerce Websites", "Portfolio Websites", "Landing Pages"]'::jsonb),
('IoT Development', 'Hardware prototypes, firmware implementation and dynamic web controls.', '["ESP32 Projects", "Arduino Projects", "Smart Water Monitoring", "GPS Tracking Systems"]'::jsonb),
('Hardware & Networking', 'Onsite server setup, structured LAN/WAN design, and maintenance diagnostics.', '["Computer Maintenance", "Network Installation", "Server Configuration", "Technical Support"]'::jsonb),
('Data Entry Services', 'Precision spreadsheet processing, cleaning, and custom script integrations.', '["Data Processing", "Excel Management", "Data Cleaning", "Administrative Support"]'::jsonb);

INSERT INTO projects (title, description, image, category, technologies, github_url, demo_url) VALUES
('Smart Water Monitoring System', 'An IoT solution combining ESP32 microcontrollers, flow sensors, and a real-time web portal to monitor water consumption and prevent leakage in public reserves.', 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800', 'IoT Development', ARRAY['React', 'Node.js', 'ESP32', 'C++', 'Cosem Protocol', 'MongoDB'], 'https://github.com/legese-tsegaye/smart-water-monitoring', 'https://legese-iot-water.example.com'),
('Ride Taxi Booking Application', 'Highly responsive mobile and web taxi platform with real-time maps tracking, fare calculators, route optimization options, and payment triggers.', 'https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&q=80&w=800', 'Full-Stack Development', ARRAY['React/Vite', 'Express', 'Node.js', 'Leaflet Maps API', 'TailwindCSS'], 'https://github.com/legese-tsegaye/ride-taxi-booking', 'https://legese-taxi-booking.example.com'),
('Comprehensive Inventory Management System', 'Tailored ERP module built for local enterprises featuring real-time invoice triggers, stock reorder charts, automated tracking, and interactive PDF generator.', 'https://images.unsplash.com/photo-1553413530-22e30c33a92b?auto=format&fit=crop&q=80&w=800', 'Full-Stack Development', ARRAY['Next.js', 'TailwindCSS', 'PostgreSQL', 'Drizzle ORM', 'ChartJS'], 'https://github.com/legese-tsegaye/inventory-erp', 'https://legese-inventory.example.com');

INSERT INTO testimonials (client_name, company, rating, comment, image) VALUES
('Abebe Kebede', 'Flow Dynamics Ethiopia', 5, 'Legese developed an ESP32-based flow monitoring prototype that reduced manual water level checking by 60%. His hardware integration and backend web panel was built to absolute precision.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'),
('Martha Hailu', 'St. Mary''s Tech Center', 5, 'Excellent inventory system. Our administrative productivity tripled. Legese is highly professional, responsive, and understands modern network architecture deeply.', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200');

INSERT INTO blog_posts (title, slug, content, image, category) VALUES
('Integrating ESP32 and React with WebSockets', 'integrating-esp-react-websockets', 'Many IoT projects suffer from high telemetry delay when communicating with standard backends. We set up an ESP32 microchip to send sensor data every 100ms.', 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800', 'IoT Development'),
('Deploying production ERP Web Applications', 'production-erp-web-applications', 'Running full-stack systems requires addressing high availability, backups, and secure JWT verification layers. This post outlines architectural blueprints using Express and PM2 container strategies.', 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800', 'Full-Stack Development');

INSERT INTO alerts (title, message, type, active) VALUES
('IoT Deployment Notice', 'Successfully deployed and synced ESP32 smart flow telemetry nodes. Dynamic charts are now streaming alive inside the active panel.', 'info', true);
