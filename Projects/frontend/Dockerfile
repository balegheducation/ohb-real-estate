FROM node:18

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Expose port
EXPOSE 3001

# Start command
CMD ["sh", "-c", "npm run dev -- --host 0.0.0.0 --port 3001"]

