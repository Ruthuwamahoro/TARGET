interface ITask {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    createdAt: Date;
}

export type { ITask };