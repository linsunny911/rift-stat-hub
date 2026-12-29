import express from "express";

const app = express();

const PORT = 3000;

app.get("/hello", (req, res) => {
    res.send("Hello from RiftLab.");
});

interface Champion {
    name: string,
    hp: number,
    attackRange: number
}

const champions: Champion[] = [
    {
        name: "Ahri",
        hp: 590,
        attackRange: 550
    },
    {
        name: "Lux",
        hp: 500,
        attackRange: 600
    },
    {
        name: "Garen",
        hp: 800,
        attackRange: 200
    }
];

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

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});