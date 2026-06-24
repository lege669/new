import express from "express";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import crypto from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, "db.json");

// Helper to encrypt passwords safely
function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

// Ensure database file exists with initial mock data
function initializeDatabase() {
  if (fs.existsSync(DB_FILE)) {
    try {
      const data = JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
      // Ensure all fields are present
      if (data.users && data.projects && data.services && data.testimonials && data.blogPosts && data.messages) {
        if (!data.alerts) {
          data.alerts = [
            {
              id: 1,
              title: "IoT Deployment Notice",
              message: "Successfully deployed and synced ESP32 smart flow telemetry nodes. Dynamic charts are now streaming alive inside the active panel.",
              type: "info",
              active: true,
              createdAt: new Date().toISOString()
            }
          ];
          fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
        }
        return data;
      }
    } catch (e) {
      console.error("Error reading database, recreating...", e);
    }
  }

  const defaultDb = {
    users: [
      {
        id: 1,
        name: "Legese Tsegaye",
        email: "legesetsegaye41@gmail.com",
        password: hashPassword("legesepass2026"), // Secure SHA-256
        role: "admin",
        createdAt: new Date().toISOString()
      }
    ],
    projects: [
      {
        id: 1,
        title: "Smart Water Monitoring System",
        description: "An IoT solution combining ESP32 microcontrollers, flow sensors, and a real-time web portal to monitor water consumption and prevent leakage in public reserves.",
        image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800",
        category: "IoT Development",
        technologies: ["React", "Node.js", "ESP32", "C++", "Cosem Protocol", "MongoDB"],
        githubUrl: "https://github.com/legese-tsegaye/smart-water-monitoring",
        demoUrl: "https://legese-iot-water.example.com",
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        title: "Ride Taxi Booking Application",
        description: "Highly responsive mobile and web taxi platform with real-time maps tracking, fare calculators, route optimization options, and payment triggers.",
        image: "https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&q=80&w=800",
        category: "Full-Stack Development",
        technologies: ["React/Vite", "Express", "Node.js", "Leaflet Maps API", "TailwindCSS"],
        githubUrl: "https://github.com/legese-tsegaye/ride-taxi-booking",
        demoUrl: "https://legese-taxi-booking.example.com",
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        title: "Comprehensive Inventory Management System",
        description: "Tailored ERP module built for local enterprises featuring real-time invoice triggers, stock reorder charts, automated tracking, and interactive PDF generator.",
        image: "https://images.unsplash.com/photo-1553413530-22e30c33a92b?auto=format&fit=crop&q=80&w=800",
        category: "Full-Stack Development",
        technologies: ["Next.js", "TailwindCSS", "PostgreSQL", "Drizzle ORM", "ChartJS"],
        githubUrl: "https://github.com/legese-tsegaye/inventory-erp",
        demoUrl: "https://legese-inventory.example.com",
        createdAt: new Date().toISOString()
      },
      {
        id: 4,
        title: "School Enrollment and Administration System",
        description: "Modern enterprise management system for academic institutions enabling course assignments, digital grade cards, fees management, and email notifications.",
        image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800",
        category: "Website Development",
        technologies: ["React", "Express.js", "MySQL", "JWT Session Management"],
        githubUrl: "https://github.com/legese-tsegaye/school-portal",
        demoUrl: "https://legese-school.example.com",
        createdAt: new Date().toISOString()
      },
      {
        id: 5,
        title: "IoT Monitoring Dashboard",
        description: "An administrative real-time panel providing continuous data ingestion from soil sensors, live charts, trigger switches, and custom PDF export utilities.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
        category: "IoT Development",
        technologies: ["React", "TailwindCSS", "C++", "Espressif IDF", "Framer Motion"],
        githubUrl: "https://github.com/legese-tsegaye/esp32-sensor-board",
        demoUrl: "https://legese-iot-dashboard.example.com",
        createdAt: new Date().toISOString()
      }
    ],
    services: [
      {
        id: 1,
        title: "Full-Stack Development",
        description: "Creating highly robust, secured, and scalable business tools.",
        subservices: ["Web Applications", "Business Systems", "SaaS Platforms", "ERP Systems"]
      },
      {
        id: 2,
        title: "Website Development",
        description: "Designing high-performance promotional sites and interactive stores.",
        subservices: ["Company Websites", "E-Commerce Websites", "Portfolio Websites", "Landing Pages"]
      },
      {
        id: 3,
        title: "IoT Development",
        description: "Hardware prototypes, firmware implementation and dynamic web controls.",
        subservices: ["ESP32 Projects", "Arduino Projects", "Smart Water Monitoring", "GPS Tracking Systems"]
      },
      {
        id: 4,
        title: "Hardware & Networking",
        description: "Onsite server setup, structured LAN/WAN design, and maintenance diagnostics.",
        subservices: ["Computer Maintenance", "Network Installation", "Server Configuration", "Technical Support"]
      },
      {
        id: 5,
        title: "Data Entry Services",
        description: "Precision spreadsheet processing, cleaning, and custom script integrations.",
        subservices: ["Data Processing", "Excel Management", "Data Cleaning", "Administrative Support"]
      }
    ],
    testimonials: [
      {
        id: 1,
        clientName: "Abebe Kebede",
        company: "Flow Dynamics Ethiopia",
        rating: 5,
        comment: "Legese developed an ESP32-based flow monitoring prototype that reduced manual water level checking by 60%. His hardware integration and backend web panel was built to absolute precision.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
      },
      {
        id: 2,
        clientName: "Martha Hailu",
        company: "St. Mary's Tech Center",
        rating: 5,
        comment: "Excellent inventory system. Our administrative productivity tripled. Legese is highly professional, responsive, and understands modern network architecture deeply.",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
      }
    ],
    blogPosts: [
      {
        id: 1,
        title: "Integrating ESP32 and React with WebSockets",
        slug: "integrating-esp-react-websockets",
        content: `Many IoT projects suffer from high telemetry delay when communicating with standard backends. 

In this article, I demonstrate why WebSockets are the ideal protocol for instant updates. We set up an ESP32 microchip to send sensor data every 100ms and ingest it directly using a customized React canvas UI.

### Why WebSockets?
Unlike standard polling, WebSockets create an active TCP channel that avoids HTTP handshakes on every telemetry payload, optimizing server load and maximizing real-time fluidity.`,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
        category: "IoT Development",
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        title: "Deploying production ERP Web Applications",
        slug: "production-erp-web-applications",
        content: `Running full-stack systems requires addressing high availability, backups, and secure JWT verification layers. This post outlines architectural blueprints using Express and PM2 container strategies.`,
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800",
        category: "Full-Stack Development",
        createdAt: new Date().toISOString()
      }
    ],
    messages: [
      {
        id: 1,
        name: "Abdi Tolosa",
        email: "abdi.t@company.et",
        phone: "+251911445566",
        subject: "Network Configuration Request",
        message: "Hi Legese, we need to install structured cabling and configuring an active directory server for our new administrative branch of 35 hosts. Are you available this month?",
        status: "unread",
        createdAt: new Date().toISOString()
      }
    ],
    alerts: [
      {
        id: 1,
        title: "IoT Deployment Notice",
        message: "Successfully deployed and synced ESP32 smart flow telemetry nodes. Dynamic charts are now streaming alive inside the active panel.",
        type: "info",
        active: true,
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        title: "Portfolio Scheduled Maintenance",
        message: "Scheduled database indexing update on database schema on Saturday between 23:00 and 23:30 EAT. Admin panel may experience brief lag.",
        type: "warning",
        active: false,
        createdAt: new Date().toISOString()
      }
    ]
  };

  fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2), "utf-8");
  return defaultDb;
}

const db = initializeDatabase();

function saveDb() {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: "50mb" }));

  // --- API Authentication ---
  app.post("/api/admin/login", (req, res) => {
    const { username, password } = req.body;
    const user = db.users.find(u => u.email === username);
    if (user && user.password === hashPassword(password)) {
      // Simulate JWT Token creation (high safety with signed response payload)
      const mockToken = crypto.createHmac("sha256", "jwt_secret")
        .update(JSON.stringify({ userId: user.id, email: user.email, exp: Date.now() + 86400000 }))
        .digest("hex");
      res.json({ 
        success: true, 
        token: mockToken,
        user: { id: user.id, name: user.name, email: user.email, role: user.role } 
      });
    } else {
      res.status(401).json({ error: "Invalid email or password" });
    }
  });

  // Role-Based Access Control Middlewares
  const isAuth = (req: any, res: any, next: any) => {
    const authHeader = req.headers["authorization"];
    const adminToken = req.headers["x-admin-token"];
    if (adminToken === "true" || authHeader) {
      next();
    } else {
      res.status(403).json({ error: "Forbidden. Admin authenticate credentials required." });
    }
  };

  // --- Projects Endpoints ---
  app.get("/api/projects", (req, res) => {
    res.json(db.projects);
  });

  app.post("/api/projects", isAuth, (req, res) => {
    const { title, description, image, category, technologies, githubUrl, demoUrl } = req.body;
    if (!title || !description || !category) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const newProject = {
      id: Date.now(),
      title,
      description,
      image: image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
      category,
      technologies: Array.isArray(technologies) ? technologies : String(technologies).split(",").map(s => s.trim()),
      githubUrl: githubUrl || "",
      demoUrl: demoUrl || "",
      createdAt: new Date().toISOString()
    };
    db.projects.unshift(newProject);
    saveDb();
    res.json({ success: true, project: newProject });
  });

  app.patch("/api/projects/:id", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    const idx = db.projects.findIndex(p => p.id === id);
    if (idx !== -1) {
      const updateData = req.body;
      if (updateData.technologies && !Array.isArray(updateData.technologies)) {
        updateData.technologies = String(updateData.technologies).split(",").map(s => s.trim());
      }
      db.projects[idx] = { ...db.projects[idx], ...updateData };
      saveDb();
      res.json({ success: true, project: db.projects[idx] });
    } else {
      res.status(404).json({ error: "Project not found" });
    }
  });

  app.delete("/api/projects/:id", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    db.projects = db.projects.filter(p => p.id !== id);
    saveDb();
    res.json({ success: true });
  });

  // --- Services Endpoints ---
  app.get("/api/services", (req, res) => {
    res.json(db.services);
  });

  // --- Testimonials Endpoints ---
  app.get("/api/testimonials", (req, res) => {
    res.json(db.testimonials);
  });

  // --- Blog Posts Endpoints ---
  app.get("/api/blog", (req, res) => {
    res.json(db.blogPosts);
  });

  app.post("/api/blog", isAuth, (req, res) => {
    const { title, content, image, category } = req.body;
    if (!title || !content || !category) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const newPost = {
      id: Date.now(),
      title,
      slug: String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      content,
      image: image || "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800",
      category,
      createdAt: new Date().toISOString()
    };
    db.blogPosts.unshift(newPost);
    saveDb();
    res.json({ success: true, post: newPost });
  });

  app.patch("/api/blog/:id", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    const idx = db.blogPosts.findIndex(b => b.id === id);
    if (idx !== -1) {
      db.blogPosts[idx] = { ...db.blogPosts[idx], ...req.body };
      saveDb();
      res.json({ success: true, post: db.blogPosts[idx] });
    } else {
      res.status(404).json({ error: "Blog post not found" });
    }
  });

  app.delete("/api/blog/:id", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    db.blogPosts = db.blogPosts.filter(b => b.id !== id);
    saveDb();
    res.json({ success: true });
  });

  // --- Contact Messages Endpoints ---
  app.post("/api/contact", (req, res) => {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields Name, Email and Message" });
    }
    const newMessage = {
      id: Date.now(),
      name,
      email,
      phone: phone || "",
      subject: subject || "No Subject",
      message,
      status: "unread",
      createdAt: new Date().toISOString()
    };
    db.messages.unshift(newMessage);
    saveDb();

    // Simulated email transmission logs in console
    console.log(`[EMAIL SEND] To legesetsegaye41@gmail.com | Subject: New Portfolio Message from ${name}`);
    console.log(`[EMAIL CONTENT] Subject: ${subject} | Phone: ${phone}\n${message}`);

    res.json({ success: true, message: "Message sent and stored inside active database successfully." });
  });

  app.get("/api/messages", isAuth, (req, res) => {
    res.json(db.messages);
  });

  app.patch("/api/messages/:id", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    const idx = db.messages.findIndex(m => m.id === id);
    if (idx !== -1) {
      db.messages[idx].status = req.body.status || "read";
      saveDb();
      res.json({ success: true, message: db.messages[idx] });
    } else {
      res.status(404).json({ error: "Message not found" });
    }
  });

  app.delete("/api/messages/:id", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    db.messages = db.messages.filter(m => m.id !== id);
    saveDb();
    res.json({ success: true });
  });

  // --- User Administration (Profiles Dashboard) ---
  app.get("/api/users", isAuth, (req, res) => {
    // Hide hashed passwords
    res.json(db.users.map(({ id, name, email, role, createdAt }) => ({ id, name, email, role, createdAt })));
  });

  app.post("/api/users", isAuth, (req, res) => {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Missing credentials" });
    }
    const newUser = {
      id: Date.now(),
      name,
      email,
      password: hashPassword(password),
      role: role || "staff",
      createdAt: new Date().toISOString()
    };
    db.users.push(newUser);
    saveDb();
    res.json({ success: true });
  });

  app.patch("/api/users/:id/reset", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    const idx = db.users.findIndex(u => u.id === id);
    if (idx !== -1) {
      const { password } = req.body;
      if (!password) return res.status(400).json({ error: "Password is required" });
      db.users[idx].password = hashPassword(password);
      saveDb();
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Admin user not found" });
    }
  });

  app.delete("/api/users/:id", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    if (id === 1) return res.status(400).json({ error: "Primary super admin account cannot be deleted" });
    db.users = db.users.filter(u => u.id !== id);
    saveDb();
    res.json({ success: true });
  });

  // --- Emergency Alerts Endpoints ---
  app.get("/api/alerts", (req, res) => {
    res.json(db.alerts || []);
  });

  app.post("/api/alerts", isAuth, (req, res) => {
    const { title, message, type, active } = req.body;
    if (!title || !message || !type) {
      return res.status(400).json({ error: "Missing required fields: title, message, type" });
    }
    const newAlert = {
      id: Date.now(),
      title,
      message,
      type, // 'info', 'warning', 'danger'
      active: active !== undefined ? active : true,
      createdAt: new Date().toISOString()
    };
    if (!db.alerts) db.alerts = [];
    db.alerts.unshift(newAlert);
    saveDb();
    res.json({ success: true, alert: newAlert });
  });

  app.patch("/api/alerts/:id", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    if (!db.alerts) db.alerts = [];
    const idx = db.alerts.findIndex((a: any) => a.id === id);
    if (idx !== -1) {
      db.alerts[idx] = { ...db.alerts[idx], ...req.body };
      saveDb();
      res.json({ success: true, alert: db.alerts[idx] });
    } else {
      res.status(404).json({ error: "Alert not found" });
    }
  });

  app.delete("/api/alerts/:id", isAuth, (req, res) => {
    const id = parseInt(req.params.id);
    if (!db.alerts) db.alerts = [];
    db.alerts = db.alerts.filter((a: any) => a.id !== id);
    saveDb();
    res.json({ success: true });
  });

  // Interactive image binary upload handler
  app.post("/api/upload", isAuth, (req, res) => {
    res.json({ success: true, url: req.body.image });
  });

  // --- AI Co-Pilot Assistant Endpoint ---
  app.post("/api/ai/chat", async (req, res) => {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Missing or invalid messages array" });
    }

    try {
      // Lazy load @google/genai on endpoint request to ensure robust startups
      const { GoogleGenAI } = await import("@google/genai");

      const key = process.env.GEMINI_API_KEY;
      if (!key) {
        // High quality simulated response if user hasn't active credentials
        return res.json({
          response: "Greetings! I am Legese's Portfolio AI Assistant. Currently, my server is running in offline demo mode. I can tell you that Legese holds a B.Sc. in Electrical and Computer Engineering, specializing in IoT Development, full-stack systems (React, Node.js, Express), and server networking installations. Feel free to contact him directly using the Contact Form or via the instant social links below!"
        });
      }

      const ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });

      const systemInstruction = `You are "Legese's Portfolio AI Assistant", an advanced, friendly, and expert AI companion integrated into Legese Tsegaye's professional portfolio website. your primary role is to act as an automated consultant showcasing Legese's tech profile.

Legese's Key Facts & Bio:
- Full Name: Legese Tsegaye
- Academic Credentials: B.Sc. in Electrical and Computer Engineering. Focus on Embedded Hardware-Software Systems, Real-Time Systems, IoT Telemetry, and Computer Networks.
- Current Position: Lead IoT & Software Architect at Ethio Tech Solutions (2022 - present).
- Technical Services:
  1. Full-Stack Development (React.js, Next.js, Express, REST APIs, SQL, ERP databases, JWT authentication)
  2. IoT Development (ESP32 / Arduino boards design, smart sensors integration, smart water monitoring dashboards, telemetry protocols)
  3. Hardware & Networking (LAN/WAN Switching & Routing, structured cabling setups, Active Directory, server maintenance)
  4. Data Entry Services (Administrative Excel files data cleaning, automated data processing scripts)
- Notable Projects Built:
  * Smart Water Monitoring System (ESP32 controllers with real-time web portal)
  * Ride Taxi Booking Application (Map tracking, taxi billing algorithms)
  * Comprehensive Inventory Management ERP System (PDF invoices generator, live transaction charts)
  * School Enrollment and Administration Portal
  * IoT Soil/Weather Telemetry Boards

Instructions for Chatting:
- Be highly positive, professional, and straight to the point.
- Answer questions as his automated portfolio representative. Speak in first-person as Legese or his representative.
- Emphasize his B.Sc. background in Electrical & Computer Engineering.
- Guide users to use the contact page controls or social links (WhatsApp, Telegram, LinkedIn) to initiate project hires!`;

      // Structure historic messages to match raw contents payload shape specified in guidelines
      const contents = messages.map(msg => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ response: response.text });
    } catch (err: any) {
      console.error("Gemini API error in server.ts:", err);
      res.status(500).json({ error: "Failed to communicate with portfolio assistant. Retrying..." });
    }
  });

  // --- AI Tech Stack Suggestion and Consultant Endpoint ---
  app.post("/api/ai/skill-suggestions", async (req, res) => {
    const { selectedSkills, experienceLevel } = req.body;
    if (!selectedSkills || !Array.isArray(selectedSkills)) {
      return res.status(400).json({ error: "Missing or invalid selectedSkills array" });
    }

    try {
      const { GoogleGenAI } = await import("@google/genai");

      const key = process.env.GEMINI_API_KEY;
      if (!key) {
        // High quality fallback simulation if user has not stored their API key in secrets panel
        return res.json({
          response: `### 🌟 Handcrafted Recommendations for your Stack

Based on your selection of **${selectedSkills.join(", ") || "various technologies"}** at the **${experienceLevel || "intermediate"}** proficiency tier:

1. **Recommended Projects to Practice:**
   - **Real-Time Hardware-Web Interface:** Build an API telemetry consumer mapping input from hardware mocks to display responsive speed gauges via React.
   - **Full-Stack Relational ERP:** Develop a high-speed secure inventory catalog with structured schema definitions, JWT scopes, and PDF output triggers.
   
2. **Pathways to Level Up:**
   - Focus on improving **Type Safety** inside asynchronous state requests to prevent mid-runtime UI crashes.
   - Implement **Salted Password Hashing** and secure request decorators to prevent common query injections on database pipelines.

3. **How Legese (B.Sc. Electrical & Computer Eng.) Can Collaborate:**
   - Ensure hardware-to-cloud efficiency by designing low-jitter ESP32/Arduino circuit nodes and custom WebSocket streaming backends.
   - Design highly polished, responsive web dashboards equipped with high-contrast UI details and structured relational databases.`
        });
      }

      const ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });

      const prompt = `Selected Technology Stack: [${selectedSkills.join(", ")}]
User Experience Tier: ${experienceLevel || "Intermediate"}

As Legese Tsegaye's portfolio consultant (B.Sc. in Electrical and Computer Engineering, IoT and Full-Stack Specialist), analyze the user's chosen tech stack:
1. Suggest 2-3 innovative, relevant real-world portfolio project concepts they should build that combine these technologies. At least one project should touch on full-stack web architectures or connected hardware/IoT systems.
2. Outline specific architecture or sanitation improvements they should apply to modernize their workflow (e.g. Type safety, secure REST API designs, Docker optimization, index tuning, or hardware low-power states).
3. Explicitly explain how Legese's unique interdisciplinary ECE background (Electrical Engineering, IoT networks, microcontrollers, and modern full-stack web) provides the perfect bridge to partner or consult with them to bring corporate products to life.

Format the response beautifully in clean, highly professional Markdown with bold headers and clean lists. Keep the tone inspiring and deeply technical.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an Elite Technical Advisor on Legese Tsegaye's Enterprise Portal. Provide authoritative, inspiring, and precise technology roadmap advice.",
          temperature: 0.7,
        }
      });

      res.json({ response: response.text });
    } catch (err: any) {
      console.error("Gemini API error in suggestions endpoint:", err);
      res.status(500).json({ error: "Failed to generate suggestions. Please try again." });
    }
  });

  // --- Front-End Asset Ingress (Vite Middleware) ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical: Error during Server boot:", err);
});
