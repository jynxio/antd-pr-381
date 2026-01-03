import { Button, notification } from 'antd';

const maxDuration = Math.pow(2, 31) - 1; // ms
const exceededDuration = maxDuration + 1; // ms

function Notification() {
    const [{ info }, ctx] = notification.useNotification();

    const persist = () => info({ description: '< Max Duration', duration: maxDuration / 1000 });
    const flash = () => info({ description: '= Max Duration', duration: exceededDuration / 1000 });

    return (
        <div style={{ display: 'flex', gap: '1rem' }}>
            {ctx}

            <Button onClick={flash}>{'= Max Duration'}</Button>
            <Button onClick={persist}>{'< Max Duration'}</Button>
        </div>
    );
}

export { Notification };
