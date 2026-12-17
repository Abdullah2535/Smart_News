# ==========================================
# Stage 1: Build the Angular App
# ==========================================
FROM node:20-alpine AS build
WORKDIR /app

# Copy package files first to cache npm install layer
COPY package*.json ./
RUN npm ci

# Copy source code and run production build
COPY . .
RUN npm run build -- --configuration=production

# ==========================================
# Stage 2: Serve with Nginx
# ==========================================
FROM nginx:alpine

# Remove default Nginx config and copy ours
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy compiled Angular browser bundle into Nginx web root
COPY --from=build /app/dist/FrontEnd/browser /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]