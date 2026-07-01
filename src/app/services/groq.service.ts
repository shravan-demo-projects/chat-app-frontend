// src/app/services/groq.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GroqService {
  private apiUrl = 'http://localhost:8088/api/groq';

  constructor(private http: HttpClient) {}

  sendMessage(userId: number, chatId: number, prompt: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/message?userId=${userId}&chatId=${chatId}`, { prompt });
  }

  getMessages(userId: number, chatId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/messages?userId=${userId}&chatId=${chatId}`);
  }

  updateMessage(userId: number, chatId: number, messageId: number, prompt: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/updatemessage?userId=${userId}&chatId=${chatId}&messageId=${messageId}`, { prompt });
  }
}
