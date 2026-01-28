import { Button, Card, Col, Row, Statistic, Typography } from 'antd';
import React, { useEffect } from 'react';
import { useModel } from 'umi';
import GameResult from './components/GameResult';
import GuessHistory from './components/GuessHistory';
import GuessInput from './components/GuessInput';

const Bai1: React.FC = () => {
  const {
    attempts,
    history,
    result,
    isGameOver,
    MAX_ATTEMPTS,
    startGame,
    guess,
  } = useModel('bai1');

  useEffect(() => {
    startGame();
  }, []);

  return (
    <Card title="Trò chơi đoán số" style={{ maxWidth: 800, margin: '20px auto' }}>
      <Typography.Paragraph>
        Hệ thống đã chọn một số từ 1 đến 100. Bạn có {MAX_ATTEMPTS} lượt để đoán.
      </Typography.Paragraph>

      <Row gutter={16} style={{ marginBottom: 20 }}>
        <Col span={12}>
          <Statistic title="Lượt đã dùng" value={attempts} suffix={`/ ${MAX_ATTEMPTS}`} />
        </Col>
      </Row>

      <GameResult result={result} isGameOver={isGameOver} />

      <GuessInput onGuess={guess} disabled={isGameOver} />

      {isGameOver && (
        <Button type="primary" onClick={startGame} style={{ marginTop: 10 }}>
          Chơi lại
        </Button>
      )}

      <GuessHistory history={history} />
    </Card>
  );
};

export default Bai1;