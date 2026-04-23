# Use Node.js 18
FROM node:18

WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy all source code
COPY . .

# Expose React default port
EXPOSE 3000

# Start the React app
CMD ["npm", "start"]