import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from '../app'; // ← import Task interface from app.ts

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private api = 'http://localhost:3000/tasks';

  constructor(private http: HttpClient) {}

  getTasks() {
    return this.http.get<Task[]>(this.api);
  }

  addTask(task: Pick<Task, 'text'>) {
    return this.http.post<Task>(this.api, task);
  }

  deleteTask(taskId: number) {
    return this.http.delete<void>(`${this.api}/${taskId}`);
  }

  aiSuggest(task: string) {
    return this.http.post<any>(
      'http://localhost:3000/ai-suggest',
      { task }
    );
  }

  
}