import { PlusOutlined } from '@ant-design/icons';
import { Button, Card, Typography } from 'antd';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { useModel } from 'umi';
import { TodoItem } from '@/services/Bai2';
import TodoList from './components/TodoList';
import TodoModal from './components/TodoModal';

const Bai2: React.FC = () => {
    const {
        todos,
        loading,
        refresh,
        addTodo,
        toggleTodo,
        deleteTodo,
        editTodo,
    } = useModel('bai2');

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [currentTodo, setCurrentTodo] = useState<TodoItem | null>(null);

    useEffect(() => {
        refresh();
    }, []);

    const handleOpenAdd = () => {
        setCurrentTodo(null);
        setIsModalVisible(true);
    };

    const handleOpenEdit = (item: TodoItem) => {
        setCurrentTodo(item);
        setIsModalVisible(true);
    };

    const handleCancel = () => {
        setIsModalVisible(false);
    };

    const handleFinish = async (values: { text: string; time?: moment.Moment }) => {
        const timeStr = values.time ? values.time.toISOString() : undefined;
        if (currentTodo) {
            await editTodo(currentTodo.id, values.text, timeStr);
        } else {
            await addTodo(values.text, timeStr);
        }
        setIsModalVisible(false);
    };

    return (
        <Card
            title="Todo List"
            style={{ maxWidth: 600, margin: '20px auto' }}
            extra={
                <Button type="primary" icon={<PlusOutlined />} onClick={handleOpenAdd}>
                    Thêm công việc
                </Button>
            }
        >
            <Typography.Paragraph>
                Danh sách công việc của bạn
            </Typography.Paragraph>

            <TodoList
                todos={todos}
                loading={loading}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEditClick={handleOpenEdit}
            />

            <TodoModal
                visible={isModalVisible}
                onCancel={handleCancel}
                onFinish={handleFinish}
                loading={loading}
                title={currentTodo ? 'Sửa công việc' : 'Thêm công việc'}
                initialValues={
                    currentTodo
                        ? { text: currentTodo.text, time: currentTodo.time }
                        : undefined
                }
            />
        </Card>
    );
};

export default Bai2;
