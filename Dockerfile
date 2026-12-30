# syntax=docker/dockerfile:1

# Build-time variable: which Node version to use
ARG NODE_VERSION=22.21.0

# Base image: Linux (alpine) with Node already installed
FROM node:${NODE_VERSION}-alpine

# Run in production mode
ENV NODE_ENV production

# Folder inside the image where the next commands run
WORKDIR /usr/src/app

# Copy only package files first so the npm install layer is cached
COPY package*.json ./
RUN npm ci --omit=dev

# Run the app as the non-root "node" user (safer)
USER node

# Copy the rest of the project
COPY . .

# Documents the port the app listens on (does not publish it)
EXPOSE 5000

# Command that starts the container
CMD node server.js
