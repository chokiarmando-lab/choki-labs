import type { Project } from "../types/project";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getProjects(): Promise<Project[]> {
    if (!API_URL) {
        throw new Error("NEXT_PUBLIC_API_URL belum diatur");
    }

    const response = await fetch(`${API_URL}/projects/`, {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error(`Gagal mengambil project: ${response.status}`);
    }

    return response.json();
}