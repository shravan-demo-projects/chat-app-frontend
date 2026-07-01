// src/app/components/chat-view/chat-view.component.ts
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GroqService } from '../../services/groq.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-view',
  templateUrl: './chat-view.component.html',
  styleUrls: ['./chat-view.component.css'],
  imports: [CommonModule, FormsModule] 
})
export class ChatViewComponent {
  messages: any[] = [];
  prompt: string = '';
  chatId: number = 0;

  constructor(private route: ActivatedRoute, private groqService: GroqService) {}

  ngOnInit() {
    this.chatId = +this.route.snapshot.paramMap.get('chatId')!;
    this.groqService.getMessages(1, this.chatId).subscribe((messages) => {
      this.messages = messages;
    });
  }

  sendMessage() {
    this.groqService.sendMessage(1, this.chatId, this.prompt).subscribe((response) => {
      this.messages.push(response);
      this.prompt = '';
    });
  }
}
