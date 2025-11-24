FROM node:18

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Generate Prisma Client will be done at runtime to ensure correct platform
# Expose port
EXPOSE 3000

# Start command - generate Prisma Client first, then start
CMD sh -c "npx prisma generate && npm run start:dev"

