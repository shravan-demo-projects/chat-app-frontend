// src/app/components/chat-list/chat-list.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ChatService } from '../../services/chat.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-list',
  templateUrl: './chat-list.component.html',
  styleUrls: ['./chat-list.component.css'],
  imports: [CommonModule, FormsModule] 
})
export class ChatListComponent {
  chats: any[] = [];

  constructor(private chatService: ChatService, private router: Router) {}

  ngOnInit() {
    this.chatService.getChats(1).subscribe((chats) => {
      this.chats = chats;
    });
  }

  viewChat(chatId: number) {
    this.router.navigate([`/chat/${chatId}`]);
  }

  startNewChat() {
    this.router.navigate(['/startchat']);
  }
}
