export interface Project {
    id: number;
    title: string;
    slug: string;
    description: string | null;
    category: string | null;
    status: string;
    created_at: string;
    updated_at: string;
}