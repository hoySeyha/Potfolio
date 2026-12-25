# syntax=docker/dockerfile:1
# ↑ Use the latest stable Dockerfile syntax.

# =====================================================================
# Stage 1: build the Next.js app into static HTML/CSS/JS files
# =====================================================================

# Start from Node.js 22 on Alpine Linux (small image). Name this stage "builder".
FROM node:22-alpine AS builder

# All following commands run inside /app (created if missing).
WORKDIR /app

# Copy only the package files first, so Docker can cache the install step:
# if these two files do not change, the next build reuses installed packages.
COPY package.json yarn.lock ./

# Install the exact versions from yarn.lock; fail if the lockfile is out of date.
# --network-timeout 600000: wait up to 10 minutes per download (large packages / slow networks).
RUN yarn install --frozen-lockfile --network-timeout 600000

# Copy the rest of the source code (files in .dockerignore are skipped).
COPY . .

# Build-time values. Next.js bakes NEXT_PUBLIC_* into the JavaScript during
# the build, so pass them with --build-arg (deploy.yml already does this).
ARG NEXT_PUBLIC_APP_URL
ARG NEXT_PUBLIC_API_URL

# Turn off Next.js anonymous telemetry during the build.
ENV NEXT_TELEMETRY_DISABLED=1

# Run "next build". With output: "export" in next.config.ts, this writes the
# finished static site to /app/out.
RUN yarn build


# =====================================================================
# Stage 2: serve the static files with Apache (no Node.js in this image)
# =====================================================================

# Start a fresh, small image with only the Apache web server 2.4 on Alpine.
FROM httpd:2.4-alpine

# Replace Apache's default config with ours (logging, security, 404 page, caching, gzip).
COPY apache/httpd.conf /usr/local/apache2/conf/httpd.conf

# Copy the built site from stage 1 into Apache's web root (the folder it serves).
COPY --from=builder /app/out/ /usr/local/apache2/htdocs/

# Check the Apache config syntax now, so a mistake fails the build instead of the container.
RUN httpd -t

# Document that Apache listens on port 80 (map it with: docker run -p 8080:80).
EXPOSE 80

# Start Apache in the foreground so the container keeps running.
CMD ["httpd-foreground"]
