import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, map } from 'rxjs';

export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  private apiUrl = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  // Login
  login(username: string, password: string): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/login`, { username, password }).pipe(
      map(user => {
        this.setCurrentUser(user); // sauvegarde côté client
        return user;
      })
    );
  }

  // Stocke l'utilisateur connecté
  setCurrentUser(user: User) {
    this.currentUserSubject.next(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  // Récupère l'utilisateur connecté
  getCurrentUser(): User | null {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      const user = JSON.parse(stored) as User;
      this.currentUserSubject.next(user);
      return user;
    }
    return this.currentUserSubject.value;
  }

  // Logout
  logout() {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
  }
}
