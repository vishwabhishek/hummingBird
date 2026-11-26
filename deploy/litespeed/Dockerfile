# Stage 1: Build Next.js Static Export
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build:litespeed

# Stage 2: Serve with OpenLiteSpeed
FROM litespeedtech/openlitespeed:latest

# Copy built static export + .htaccess into OpenLiteSpeed default vhost document root
COPY --from=builder /app/out /var/www/vhosts/localhost/html
COPY deploy/litespeed/vhconf.conf /usr/local/lsws/conf/vhosts/Example/vhconf.conf

# Ensure OpenLiteSpeed reads .htaccess and proper mime types
RUN sed -i 's/docRoot.*/docRoot \/var\/www\/vhosts\/localhost\/html/' /usr/local/lsws/conf/vhosts/Example/vhconf.conf

EXPOSE 80 443 443/udp
