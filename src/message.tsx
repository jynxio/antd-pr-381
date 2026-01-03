import { Button, message } from 'antd';

const maxDuration = Math.pow(2, 31) - 1; // ms
const exceededDuration = maxDuration + 1; // ms

function Message() {
    const [{ info }, ctx] = message.useMessage();

    const persist = () => info('< Max Duration', maxDuration / 1000);
    const flash = () => info('= Max Duration', exceededDuration / 1000);

    return (
        <div style={{ display: 'flex', gap: '1rem' }}>
            {ctx}

            <Button onClick={flash}>{'= Max Duration'}</Button>
            <Button onClick={persist}>{'< Max Duration'}</Button>
        </div>
    );
}

export { Message };
