# Use Node image
FROM node:20-alpine

# Working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build app
RUN npm run build

# Install serve package
RUN npm install -g serve

# Expose frontend port
EXPOSE 5173

# Serve production build
CMD ["serve", "-s", "dist", "-l", "5173"]