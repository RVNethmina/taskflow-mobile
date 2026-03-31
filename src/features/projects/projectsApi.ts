import { mockProjects } from "@/features/projects/mockProjects";
import { Project } from "@/types/project";

function wait(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getProjects(): Promise<Project[]> {
    await wait(600);
    return mockProjects;
}

export async function getProjectById(id: string): Promise<Project> {
    await wait(400);

    const project = mockProjects.find((item) => item.id === id);

    if (!project) {
        throw new Error("Project not found");
    }

    return project;
}