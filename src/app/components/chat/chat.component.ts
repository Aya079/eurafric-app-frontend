// src/app/components/chat/chat.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

interface ChatMessage {
  id?: number;
  sender: string;
  content: string;
  room: string;
  timeSent?: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {
  messages: ChatMessage[] = [];
  messageContent: string = '';
  username: string = '';
  currentRoom: string = 'general';
  rooms: string[] = ['general', 'tech', 'random'];

  constructor(private http: HttpClient, private authService: AuthService) {}

  ngOnInit() {
    const user = this.authService.getCurrentUser();
    this.username = user?.username || 'Utilisateur';
    this.loadMessages();
  }

  loadMessages() {
    this.http.get<ChatMessage[]>(`http://localhost:8080/api/chat/history/${this.currentRoom}`)
      .subscribe(msgs => this.messages = msgs);
  }

  selectRoom(room: string) {
    this.currentRoom = room;
    this.loadMessages();
  }

  sendMessage() {
    if (!this.messageContent.trim()) return;

    const msg: ChatMessage = {
      sender: this.username,
      content: this.messageContent,
      room: this.currentRoom
    };

    this.http.post<ChatMessage>('http://localhost:8080/api/chat', msg)
      .subscribe(savedMsg => {
        this.messages.push(savedMsg);
        this.messageContent = '';
      });
  }
}
