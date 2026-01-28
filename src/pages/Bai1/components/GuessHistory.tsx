import { List, Tag, Typography } from 'antd';
import React from 'react';

interface Props {
    history: number[];
}

const GuessHistory: React.FC<Props> = ({ history }) => {
    return (
        <div style={{ marginTop: 20 }}>
            <Typography.Text strong>Lịch sử đoán:</Typography.Text>
            <List
                grid={{ gutter: 16, column: 4 }}
                dataSource={history}
                renderItem={(item, index) => (
                    <List.Item>
                        <Tag color="blue">Lần {index + 1}: {item}</Tag>
                    </List.Item>
                )}
                style={{ marginTop: 10 }}
            />
        </div>
    );
};

export default GuessHistory;
