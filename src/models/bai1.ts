import { getRandomNumber } from '@/services/Bai1';
import { useState } from 'react';

export default () => {
    const [target, setTarget] = useState<number>(0);
    const [attempts, setAttempts] = useState<number>(0);
    const [history, setHistory] = useState<number[]>([]);
    const [result, setResult] = useState<string>('');
    const [isGameOver, setIsGameOver] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    const MAX_ATTEMPTS = 10;

    const startGame = async () => {
        setLoading(true);
        const num = await getRandomNumber();
        setTarget(num);
        setAttempts(0);
        setHistory([]);
        setResult('');
        setIsGameOver(false);
        setLoading(false);
    };

    const guess = (number: number) => {
        if (isGameOver) return;

        const newAttempts = attempts + 1;
        setAttempts(newAttempts);
        setHistory([...history, number]);

        if (number === target) {
            setResult('Chúc mừng! Bạn đã đoán đúng!');
            setIsGameOver(true);
        } else if (newAttempts >= MAX_ATTEMPTS) {
            setResult(`Bạn đã hết lượt! Số đúng là ${target}.`);
            setIsGameOver(true);
        } else if (number < target) {
            setResult('Bạn đoán quá thấp!');
        } else {
            setResult('Bạn đoán quá cao!');
        }
    };

    return {
        target,
        attempts,
        history,
        result,
        isGameOver,
        loading,
        MAX_ATTEMPTS,
        startGame,
        guess,
    };
};
