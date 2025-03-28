import React, { useEffect, useState } from 'react';
import ChatThread from '@/components/Chats';
import { VITE_APP_SOCKET_URL } from '@env';

export default function Chat() {
    const socketUrl = "wss://ragbase-socketapi-graphql-dev.bitcotapps.com"
    console.log(socketUrl)
    const [ws, setWs] = useState<WebSocket | null>(null)

    useEffect(() => {
        const newWs = new WebSocket(socketUrl)
        setWs(newWs)
    }, [socketUrl])

    useEffect(() => {
        if (ws) {
            console.log('connected')
          ws.onerror = function (error) {
            console.error('va_socket_error:', error)
          }
        }
        return () => {
          ws && ws.close()
        }
      }, [ws])

    return (
        <ChatThread 
            socket={ws}
            setWs={setWs}
        />
    );
}


