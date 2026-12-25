
# syntax=docker/dockerfile:1

# ==========================================
# Stage 1: Build Next.js static website
# ==========================================
FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency files
COPY package.json yarn.lock ./

# Install dependencies and remove Yarn download cache
RUN yarn install \
    --frozen-lockfile \
    --network-timeout 600000 \
    --cache-folder /tmp/yarn-cache \
    && rm -rf /tmp/yarn-cache

# Copy application source
COPY . .

# Build-time environment variables
ARG NEXT_PUBLIC_APP_URL
ARG NEXT_PUBLIC_API_URL

ENV NEXT_TELEMETRY_DISABLED=1

# Generate static website
RUN yarn build


# ==========================================
# Stage 2: Apache production server
# ==========================================
FROM httpd:2.4-alpine

# Apache configuration
COPY apache/httpd.conf /usr/local/apache2/conf/httpd.conf

# Copy static website
COPY --from=builder /app/out/ /usr/local/apache2/htdocs/

# Validate Apache configuration
RUN httpd -t

EXPOSE 80

CMD ["httpd-foreground"]
