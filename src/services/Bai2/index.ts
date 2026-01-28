export interface TodoItem {
    id: number;
    text: string;
    completed: boolean;
    time?: string;
}

const STORAGE_KEY = 'umi_bai2_todos';

export const getTodos = async (): Promise<TodoItem[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const data = localStorage.getItem(STORAGE_KEY);
            resolve(data ? JSON.parse(data) : []);
        }, 200);
    });
};

export const saveTodos = async (todos: TodoItem[]): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
            resolve();
        }, 200);
    });
};
