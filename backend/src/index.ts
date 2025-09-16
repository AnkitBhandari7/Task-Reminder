import dotenv from "dotenv";
dotenv.config();
import { createApp } from "./app";
import { connectDB } from "./config/db";

const PORT = process.env.PORT || 3000;

async function start() {
    await connectDB();
    const app = createApp();
    app.listen(PORT, () => {
        console.log(`🚀 Server listening on http://localhost:${PORT}`);
    });
}

start().catch(err => {
    console.error("Failed to start server", err);
    process.exit(1);
});
