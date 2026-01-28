import { DatePicker, Form, Input, Modal } from 'antd';
import moment from 'moment';
import React, { useEffect } from 'react';

interface Props {
    visible: boolean;
    onCancel: () => void;
    onFinish: (values: { text: string; time?: moment.Moment }) => void;
    initialValues?: { text: string; time?: string };
    title: string;
    loading: boolean;
}

const TodoModal: React.FC<Props> = ({
    visible,
    onCancel,
    onFinish,
    initialValues,
    title,
    loading,
}) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (visible) {
            if (initialValues) {
                form.setFieldsValue({
                    text: initialValues.text,
                    time: initialValues.time ? moment(initialValues.time) : undefined,
                });
            } else {
                form.resetFields();
            }
        }
    }, [visible, initialValues, form]);

    const handleOk = () => {
        form.validateFields().then((values) => {
            onFinish(values);
        });
    };

    return (
        <Modal
            title={title}
            visible={visible}
            onOk={handleOk}
            onCancel={onCancel}
            confirmLoading={loading}
            okText="Lưu"
            cancelText="Hủy"
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="text"
                    label="Nội dung"
                    rules={[{ required: true, message: 'Vui lòng nhập nội dung công việc!' }]}
                >
                    <Input placeholder="Nhập công việc..." />
                </Form.Item>
                <Form.Item name="time" label="Thời gian">
                    <DatePicker showTime format="YYYY-MM-DD HH:mm:ss" style={{ width: '100%' }} />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default TodoModal;
