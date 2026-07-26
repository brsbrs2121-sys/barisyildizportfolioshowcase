import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  
  // Cloud Run / Firebase App Hosting provides the port dynamically in process.env.PORT.
  // We fall back to 3000 for local development.
  const PORT = process.env.PORT || 3000;

  // JSON and URL-encoded body parsers
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Routes (if any) can be placed here
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    // For development mode, we use Vite's dev server as middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // For production mode, serve the pre-built static files from the 'dist' directory
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // CRITICAL: Bind to host 0.0.0.0 to accept traffic from outside the container
  app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Server is running in ${process.env.NODE_ENV || "development"} mode`);
    console.log(`Listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
