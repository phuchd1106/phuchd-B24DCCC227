import { TodoItem, getTodos, saveTodos } from '@/services/Bai2';
import { useCallback, useState } from 'react';

export default () => {
    const [todos, setTodos] = useState<TodoItem[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    const refresh = useCallback(async () => {
        setLoading(true);
        const data = await getTodos();
        setTodos(data);
        setLoading(false);
    }, []);

    const syncFunc = async (newTodos: TodoItem[]) => {
        setTodos(newTodos);
        await saveTodos(newTodos);
    };

    const addTodo = async (text: string, time?: string) => {
        const newTodo: TodoItem = {
            id: Date.now(),
            text,
            completed: false,
            time,
        };
        const newTodos = [...todos, newTodo];
        await syncFunc(newTodos);
    };

    const toggleTodo = async (id: number) => {
        const newTodos = todos.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item
        );
        await syncFunc(newTodos);
    };

    const deleteTodo = async (id: number) => {
        const newTodos = todos.filter((item) => item.id !== id);
        await syncFunc(newTodos);
    };

    const editTodo = async (id: number, newText: string, newTime?: string) => {
        const newTodos = todos.map((item) =>
            item.id === id ? { ...item, text: newText, time: newTime } : item
        );
        await syncFunc(newTodos);
    };

    return {
        todos,
        loading,
        refresh,
        addTodo,
        toggleTodo,
        deleteTodo,
        editTodo,
    };
};
