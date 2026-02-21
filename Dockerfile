FROM oven/bun
COPY . .

RUN bun install

# Expose the port the application will run on
EXPOSE 5173

#Start the BUN server
CMD ["bun", "run", "dev"]
