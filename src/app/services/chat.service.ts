// src/app/services/chat.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private apiUrl = 'http://localhost:8088/api/chat';

  constructor(private http: HttpClient) {}

  startChat(userId: number, chatName: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/startchat?userId=${userId}&chatName=${chatName}`, {});
  }

  getChats(userId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/chats?userId=${userId}`);
  }

  getChatById(userId: number, chatId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/getchatbyid?userId=${userId}&chatId=${chatId}`);
  }

  deleteChat(userId: number, chatId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deletechatbyid?userId=${userId}&chatId=${chatId}`);
  }
}
