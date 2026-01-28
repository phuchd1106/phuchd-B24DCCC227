import { TodoItem } from '@/services/Bai2';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Checkbox, List, Modal, Tag, Typography } from 'antd';
import moment from 'moment';
import React from 'react';

interface Props {
    todos: TodoItem[];
    loading: boolean;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEditClick: (item: TodoItem) => void;
}

const TodoList: React.FC<Props> = ({ todos, loading, onToggle, onDelete, onEditClick }) => {
    const handleDelete = (id: number) => {
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: 'Bạn có chắc chắn muốn xóa công việc này?',
            onOk: () => onDelete(id),
        });
    };

    return (
        <List
            pagination={{
                position: 'bottom',
                pageSize: 7,
                showSizeChanger: true,
                pageSizeOptions: ['7', '14', '21'],
            }}
            loading={loading}
            dataSource={todos}
            bordered
            renderItem={(item) => (
                <List.Item
                    actions={[
                        <Button
                            type="link"
                            icon={<EditOutlined />}
                            onClick={() => onEditClick(item)}
                        />,
                        <Button
                            type="link"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => handleDelete(item.id)}
                        />,
                    ]}
                >
                    <List.Item.Meta
                        avatar={
                            <Checkbox
                                checked={item.completed}
                                onChange={() => onToggle(item.id)}
                            />
                        }
                        title={
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography.Text delete={item.completed} style={{ marginRight: 8 }}>
                                    {item.text}
                                </Typography.Text>
                                {item.time && (
                                    <Tag color="blue">
                                        {moment(item.time).format('YYYY-MM-DD HH:mm:ss')}
                                    </Tag>
                                )}
                            </div>
                        }
                    />
                </List.Item>
            )}
        />
    );
};

export default TodoList;
