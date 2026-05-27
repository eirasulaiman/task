import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from './services/task';

export interface Task {   // ← removed duplicate "interface", added "export"
  id: number;
  text: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  newTask = '';
  aiSuggestion = '';

  tasks = signal<Task[]>([]);

  constructor(private taskService: TaskService) {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe({
      next: (res) => this.tasks.set(res),
      error: (err) => console.error('Failed to load tasks', err)
    });
  }

  addTask() {
    if (!this.newTask.trim()) return;

    const taskText = this.newTask; // Simpan teks sebelum direset
    const taskData = { text: taskText };

    this.taskService.addTask(taskData).subscribe({
      next: (createdTask) => {
        this.tasks.update(tasks => [...tasks, createdTask]);
        this.newTask = '';

        // Automatik panggil motivation jika task >= 4
        if (this.tasks().length >= 4) {
          this.generateAI(taskText);
        }
      }
    });
  }

  removeTask(taskId: number) {
    this.taskService.deleteTask(taskId).subscribe({
      next: () => {
        this.tasks.update(tasks => tasks.filter(t => t.id !== taskId));
      }
    });
  }

  generateAI(text?: string) {
    const query = text || this.newTask;

  this.taskService
    .aiSuggest(query)
    .subscribe({
      next: (res) => {

        this.aiSuggestion =
          res.suggestion;

      },

      error: (err) => {
        console.log(err);
      }

    });

}


}