import { Project } from "@/types/project";

export const mockProjects: Project[] = [
    {
        id: "p1",
        name: "TaskFlow Mobile",
        description: "A production-minded mobile task management app built with Expo.",
        status: "In Progress",
        taskCount: 12,
        owner: "Ravindu",
    },
    {
        id: "p2",
        name: "Code Coach",
        description: "A learning support tool for beginner programmers with guided feedback.",
        status: "Planning",
        taskCount: 8,
        owner: "Ravindu",
    },
    {
        id: "p3",
        name: "Portfolio Platform",
        description: "A developer portfolio that highlights cloud, DevOps, and product work.",
        status: "Completed",
        taskCount: 16,
        owner: "Ravindu",
    },
    {
        id: "p4",
        name: "Microservices Dashboard",
        description: "A dashboard for monitoring services, deployments, and project progress.",
        status: "In Progress",
        taskCount: 21,
        owner: "Ravindu",
    },
];