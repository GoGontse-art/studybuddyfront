import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import {
  Dashboard,
  StudyTask,
  StudyTest,
  Subject,
  TaskPayload,
  TestPayload,
} from '../models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private base = 'http://localhost:5211/api'; // <-- use your API's port

  // Subjects
  getSubjects() {
    return this.http.get<Subject[]>(`${this.base}/subjects`);
  }
  addSubject(subject: { name: string; color: string }) {
    return this.http.post<Subject>(`${this.base}/subjects`, subject);
  }
  deleteSubject(id: number) {
    return this.http.delete<void>(`${this.base}/subjects/${id}`);
  }

  // Tasks
  getTasks() {
    return this.http.get<StudyTask[]>(`${this.base}/tasks`);
  }
  addTask(task: TaskPayload) {
    return this.http.post<StudyTask>(`${this.base}/tasks`, task);
  }
  updateTask(id: number, task: TaskPayload) {
    return this.http.put<void>(`${this.base}/tasks/${id}`, task);
  }
  toggleTask(id: number) {
    return this.http.patch<StudyTask>(`${this.base}/tasks/${id}/toggle`, {});
  }
  deleteTask(id: number) {
    return this.http.delete<void>(`${this.base}/tasks/${id}`);
  }

  // Tests
  getTests() {
    return this.http.get<StudyTest[]>(`${this.base}/tests`);
  }
  addTest(test: TestPayload) {
    return this.http.post<StudyTest>(`${this.base}/tests`, test);
  }
  deleteTest(id: number) {
    return this.http.delete<void>(`${this.base}/tests/${id}`);
  }

  // Dashboard
  getDashboard() {
    return this.http.get<Dashboard>(`${this.base}/dashboard`);
  }
}