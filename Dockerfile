# Use official Node image
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all files
COPY . .

# Build the React app
RUN npm run build

# Production: serve using a lightweight server
RUN npm install -g serve

# Expose port
EXPOSE 4173

# Start the app
CMD ["serve", "-s", "dist", "-l", "4173"]