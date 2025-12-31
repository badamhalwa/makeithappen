import { SubscribeMessage, WebSocketGateway, WebSocketServer, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from '../chat.service';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway {
  @WebSocketServer()
  server: Server;

  constructor(private chatService: ChatService) { }

  @SubscribeMessage('joinRoom')
  handleJoinRoom(@MessageBody() matchId: string, @ConnectedSocket() client: Socket) {
    client.join(matchId);
    return { status: 'joined', matchId };
  }

  @SubscribeMessage('sendMessage')
  async handleMessage(@MessageBody() payload: { matchId: string; senderId: string; text: string }) {
    const msg = await this.chatService.saveMessage(payload.matchId, payload.senderId, payload.text);
    this.server.to(payload.matchId).emit('newMessage', msg);
  }

  @SubscribeMessage('typing')
  handleTyping(@MessageBody() payload: { matchId: string; isTyping: boolean; senderId: string }) {
    this.server.to(payload.matchId).emit('typing', payload);
  }
}
