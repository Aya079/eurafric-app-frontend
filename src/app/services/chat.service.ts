// src/app/services/chat.service.ts
import { Injectable } from '@angular/core';
import * as SockJS from 'sockjs-client';
import { Client, Message } from '@stomp/stompjs';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ChatMessage {
  sender: string;
  content: string;
  room?: string;
  timeSent?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private stompClient: Client | null = null;
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([]);
  public messages$ = this.messagesSubject.asObservable();

  constructor() {}

  connect(): void {
    const socket = new SockJS('http://localhost:8080/ws-chat');
    this.stompClient = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000
    });

    this.stompClient.onConnect = (frame: any) => {
      console.log('STOMP Connected:', frame);

      // S'abonner au topic général des messages
      this.stompClient!.subscribe('/topic/messages', (message: Message) => {
        if (message.body) {
          const msg: ChatMessage = JSON.parse(message.body);
          this.messagesSubject.next([...this.messagesSubject.value, msg]);
        }
      });
    };

    this.stompClient.onStompError = (frame) => {
      console.error('STOMP Error:', frame);
    };

    this.stompClient.activate();
  }

  disconnect(): void {
    if (this.stompClient && this.stompClient.active) {
      this.stompClient.deactivate();
      console.log('STOMP Disconnected');
    }
  }

  sendMessage(msg: ChatMessage): void {
    if (!this.stompClient || !this.stompClient.connected) {
      console.error('STOMP client not connected');
      return;
    }

    this.stompClient.publish({
      destination: '/app/sendMessage',
      body: JSON.stringify(msg)
    });
  }

  getMessages(): Observable<ChatMessage[]> {
    return this.messages$;
  }
}
