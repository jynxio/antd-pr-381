import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Divider } from 'antd';

import { Message } from './message';
import { Notification } from './notification';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <div
            style={{
                position: 'fixed',
                inset: 0,
                inlineSize: 'fit-content',
                blockSize: 'fit-content',
                margin: 'auto',
            }}
        >
            <h3>Message</h3>
            <Message />

            <Divider />

            <h3>Notification</h3>
            <Notification />

            <Divider />
            <blockquote style={{margin: 0, opacity: 0.5}}>Max Duration: 2^31 - 1 ms</blockquote>
        </div>
    </StrictMode>
);
