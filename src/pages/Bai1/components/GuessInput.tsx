import { Button, Form, InputNumber } from 'antd';
import React from 'react';

interface Props {
    onGuess: (value: number) => void;
    disabled: boolean;
}

const GuessInput: React.FC<Props> = ({ onGuess, disabled }) => {
    const [form] = Form.useForm();

    const onFinish = (values: { guess: number }) => {
        onGuess(values.guess);
        form.resetFields();
    };

    return (
        <Form form={form} onFinish={onFinish} layout="inline" style={{ marginBottom: 20 }}>
            <Form.Item
                name="guess"
                rules={[
                    { required: true, message: 'Vui lòng nhập số!' },
                    { type: 'number', min: 1, max: 100, message: 'Số phải từ 1 đến 100' },
                ]}
            >
                <InputNumber
                    placeholder="Nhập số từ 1-100"
                    style={{ width: 200 }}
                    disabled={disabled}
                />
            </Form.Item>
            <Form.Item>
                <Button type="primary" htmlType="submit" disabled={disabled}>
                    Đoán
                </Button>
            </Form.Item>
        </Form>
    );
};

export default GuessInput;
