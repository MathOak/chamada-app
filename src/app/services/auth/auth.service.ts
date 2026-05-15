import { Injectable, Inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Lista fixa de usuários
  private users = [
    { id: 1, nome: 'João Silva', email: 'joao@email.com', senha: '123', role: 'aluno' },
    { id: 2, nome: 'Maria Souza', email: 'maria@email.com', senha: '123', role: 'aluno' },
    { id: 0, nome: 'Professor', email: 'admin@email.com', senha: 'admin', role: 'professor' }
  ];

  // Signal para manter o estado do usuário logado
  currentUser = signal<any>(null);

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) {
    // Recupera o usuário do localStorage apenas se estiver no navegador
    if (isPlatformBrowser(this.platformId)) {
      const savedUser = localStorage.getItem('user_session');
      if (savedUser) this.currentUser.set(JSON.parse(savedUser));
    }
  }

  login(email: string, senha: string): boolean {
    const user = this.users.find(u => u.email === email && u.senha === senha);

    if (user) {
      this.currentUser.set(user);
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('user_session', JSON.stringify(user));
      }

      // Redirecionamento baseado na role
      if (user.role === 'professor') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/checkin']);
      }
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('user_session');
    }
    this.router.navigate(['/login']);
  }
}
