import express from "express";
import type { Champion } from "./types/champion.js";
import { getChampions } from "./services/dataDragon.js";

const app = express();

const PORT = 3000;

// load champions and start server
try {
    const champions: Champion[] = await getChampions();

    // route handlers 
    app.get("/hello", (req, res) => {
        res.send("Hello from RiftStatHub.");
    });
    
    app.get("/api/champions", (req, res) => {
        res.json(champions);
    });
    
    app.get("/api/champions/:name", (req, res) => {
        const champName = req.params.name.toLowerCase();
        const champion = champions.find(champ => champ.name.toLowerCase() === champName);
        if (!champion) {
            res.status(404).json({
                error: "Champion not found"
            });
        } else {
            res.json(champion);
        }
    });
    // end route handlers
    
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
} catch (error) {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
}
