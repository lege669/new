# Production Cloud Deployment Guide

This guide details blueprints for deploying the Legese Tsegaye Enterprise Full-Stack Portfolio App to cloud environments.

---

## Deployment Strategy 1: Cloud VM (AWS EC2, DigitalOcean Droplet, Linode)

This structure compiles code directly on a Linux VPS and serves it continuously with **PM2** process management and **Nginx** reverse-proxying with **SSL Let's Encrypt**.

### Step 1: Initialize Cloud Server
1. Spin up a standard Linux VM with **Ubuntu 22.04 LTS**.
2. Allocate network port accesses inside security groups:
   * **TCP Port 22:** (SSH Access)
   * **TCP Port 80:** (HTTP Address)
   * **TCP Port 443:** (HTTPS Certificate Access)
   * **TCP Port 3000:** (Optional - app direct check)

### Step 2: Establish Runtime Server Environments
SSH into your droplet and install Node.js (via NodeSource) and PM2:
```bash
# Update Ubuntu package lists
sudo apt update && sudo apt upgrade -y

# Provision Node.js v20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Confirm versions
node -v
npm -v

# Install PM2 Process Manager globally
sudo npm install -p pm2 -g
```

### Step 3: Clone, Setup, and Compile
```bash
# Clone source portfolio to server
git clone <your_github_repo_url> /var/www/legese-portfolio
cd /var/www/legese-portfolio

# Install packages
npm install

# Build compiled distribution binaries
npm run build
```

### Step 4: Launch Daemonized Background Sockets via PM2
Initiate Node process monitors to stay alive in background:
```bash
pm2 start dist/server.cjs --name "legese-portfolio"

# Setup automated pm2 boot scripts matching system reboots
pm2 startup systemd
pm2 save
```

### Step 5: Configure Nginx Reverse-Proxy
Install Nginx to intercept incoming traffic on public HTTP Port 80, routing requests back to our node port `3000`:
```bash
sudo apt install nginx -y

# Create an application specific server block configuration
sudo nano /etc/nginx/sites-available/legese-portfolio
```
Paste Nginx server block instructions:
```nginx
server {
    listen 80;
    server_name legesetsegaye.com www.legesetsegaye.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```
Link and test Nginx settings:
```bash
sudo ln -s /etc/nginx/sites-available/legese-portfolio /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 6: Acquire TLS/SSL Handshake Certifications
Secure traffic using **Certbot/Let’s Encrypt**:
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d legesetsegaye.com -d www.legesetsegaye.com
```
*Certbot registers domain names and appends automated renewal timers securely into your local system cron.*

---

## Deployment Strategy 2: Serverless Container Services (GCP Cloud Run)

This applet runs in containers and is highly suited for Google Cloud Run container setups.

### Step 1: Compile Container Assets
Compile the container locally or in Cloud Build:
```bash
gcloud builds submit --tag gcr.io/your-project-id/legese-portfolio
```

### Step 2: Deploy Container
```bash
gcloud run deploy legese-portfolio \
  --image gcr.io/your-project-id/legese-portfolio \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 3000 \
  --set-env-vars="NODE_ENV=production,JWT_SECRET=legesesecuritykey2026"
```
GCP will allocate a public HTTPS route dynamically, managing horizontal container autoscaling dynamically based on visitors load logs.
