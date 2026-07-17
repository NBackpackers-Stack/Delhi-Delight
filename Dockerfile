# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Clean install dependencies
RUN npm ci

# Copy the rest of the application
COPY . .

# Build the Next.js static export
RUN npm run build

# Serve stage
FROM nginx:alpine

# Copy the static export from the builder stage
# Next.js "output: 'export'" creates an "out" directory
COPY --from=builder /app/out /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]