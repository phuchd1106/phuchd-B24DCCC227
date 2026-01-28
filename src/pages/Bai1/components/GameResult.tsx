import { Alert } from 'antd';
import React from 'react';

interface Props {
    result: string;
    isGameOver: boolean;
}

const GameResult: React.FC<Props> = ({ result, isGameOver }) => {
    if (!result) return null;

    return (
        <Alert
            message={result}
            type={isGameOver ? (result.includes('đúng') ? 'success' : 'error') : 'info'}
            showIcon
            style={{ marginBottom: 20 }}
        />
    );
};

export default GameResult;
