# # 1. Use official Node.js LTS image as base
# FROM node:20-alpine

# # 2. Set working directory inside the container
# WORKDIR /usr/src/app

# # 3. Copy package.json and package-lock.json first (for caching)
# COPY package*.json ./

# # 4. Install dependencies
# RUN npm install --production

# # 5. Copy the rest of the app's source code
# COPY . .

# # 6. Build the NestJS app
# RUN npm run build

# # 7. Expose port (default 3000 for NestJS)
# EXPOSE 3000

# # 8. Command to run the app
# CMD ["node", "dist/main.js"]

# CMD ["npm", "run", "start:dev"]

# # Note: For development purposes, consider using nodemon and mounting volumes.
# # For production, ensure environment variables are set appropriately.
# # 9. Optional: Use a multi-stage build for smaller production image
# # FROM node:20-alpine AS production
# # WORKDIR /usr/src/app
# # COPY --from=0 /usr/src/app/package*.json ./
# # RUN npm install --production
# # COPY --from=0 /usr/src/app/dist ./dist
# # EXPOSE 3000
# # CMD ["node", "dist/main.js"]

# ================================
# Stage 1: Build
# ================================
FROM node:20-alpine AS build

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install all dependencies (including dev)
RUN npm install

# Copy the rest of the application source
COPY . .

# Build the NestJS app
RUN npm run build

# ================================
# Stage 2: Production Image
# ================================
FROM node:20-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy only production dependencies
COPY package*.json ./
RUN npm install --production

# Copy built files from build stage
COPY --from=build /usr/src/app/dist ./dist

# Expose default NestJS port
EXPOSE 3000

# Start the app
CMD ["node", "dist/main.js"]
