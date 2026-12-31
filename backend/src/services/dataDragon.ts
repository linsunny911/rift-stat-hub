import type { Champion } from "../types/champion.js";

// Describes the Data Dragon champion properties currently used by RiftStatHub.
interface DataDragonChampion {
    name: string;
    stats: {
        hp: number;
        attackrange: number;
    };
}

interface DataDragonResponse {
    version: string;
    data: Record<string, DataDragonChampion>;
}

async function getLatestVersion() {
    const res = await fetch("https://ddragon.leagueoflegends.com/api/versions.json");
    if (!res.ok) {
        throw new Error(`Failed to retrieve version data: HTTP ${res.status}`);
    } 
    const versions: string[] = await res.json();
    if (versions.length === 0) {
        throw new Error("No Data Dragon verisons available");
    }
    // Data Dragon lists the newest available version first.
    return versions[0];
}

async function getChampionData(): Promise<DataDragonResponse> {
    const latestVersion = await getLatestVersion();
    const url = `https://ddragon.leagueoflegends.com/cdn/${latestVersion}/data/en_US/champion.json`;
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`Failed to retrieve champion data: HTTP ${res.status}`);
    }
    const parsedChampData = await res.json();
    return parsedChampData;
}

export async function getChampions(): Promise<Champion[]> {
    const champData = await getChampionData();
    const champDataArray = Object.values(champData.data);
    const simplifiedChampDataArray = champDataArray.map((champ) => {
        return {
            name: champ.name, 
            hp: champ.stats.hp, 
            attackRange: champ.stats.attackrange
        };  
    });
    return simplifiedChampDataArray;
}
