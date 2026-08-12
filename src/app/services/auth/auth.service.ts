import { Injectable, Inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

export type UserRole = 'aluno' | 'admin';

export interface AppUser {
  id: number;
  nome: string;
  email: string;
  senha: string;
  role: UserRole;
}

interface UsersFile {
  users: unknown;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private fallbackUsers: AppUser[] = [
    { id: 1, nome: 'João Silva', email: 'joao@email.com', senha: '123', role: 'aluno' },
    { id: 2, nome: 'Maria Souza', email: 'maria@email.com', senha: '123', role: 'aluno' },
    { id: 0, nome: 'Professor', email: 'admin@email.com', senha: 'admin', role: 'admin' }
  ];

  // Lista carregada do JSON (com fallback local).
  private users: AppUser[] = [...this.fallbackUsers];

  // Signal para manter o estado do usuário logado
  currentUser = signal<AppUser | null>(null);

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private router: Router
  ) {
    // Recupera o usuário do localStorage apenas se estiver no navegador
    if (isPlatformBrowser(this.platformId)) {
      const savedUser = localStorage.getItem('user_session');
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser) as Partial<AppUser> & { role?: string };
        const savedRole = String(parsedUser.role ?? '');

        // Compatibilidade com sessões antigas que usavam role=professor.
        if (savedRole === 'professor') {
          parsedUser.role = 'admin';
        }

        if (parsedUser.role === 'admin' || parsedUser.role === 'aluno') {
          this.currentUser.set(parsedUser as AppUser);
        }
      }

      // Carrega usuários de arquivo JSON em runtime.
      void this.loadUsersFromJson();
    }
  }

  private async loadUsersFromJson(): Promise<void> {
    try {
      const response = await fetch('/data/users.json', { cache: 'no-store' });
      if (!response.ok) {
        return;
      }

      const payload = (await response.json()) as UsersFile | unknown[];
      const source = Array.isArray(payload)
        ? payload
        : (payload as UsersFile)?.users;

      if (!Array.isArray(source)) {
        return;
      }

      const validatedUsers = source
        .map((user) => this.toValidUser(user))
        .filter((user): user is AppUser => user !== null);

      if (validatedUsers.length > 0) {
        this.users = validatedUsers;
      }
    } catch {
      // Mantem fallback sem interromper login.
    }
  }

  private toValidUser(user: unknown): AppUser | null {
    if (!user || typeof user !== 'object') {
      return null;
    }

    const candidate = user as Partial<AppUser>;
    const role = candidate.role === 'admin' || candidate.role === 'aluno'
      ? candidate.role
      : null;

    if (
      typeof candidate.id !== 'number' ||
      typeof candidate.nome !== 'string' ||
      typeof candidate.email !== 'string' ||
      typeof candidate.senha !== 'string' ||
      role === null
    ) {
      return null;
    }

    return {
      id: candidate.id,
      nome: candidate.nome,
      email: candidate.email,
      senha: candidate.senha,
      role,
    };
  }

  login(email: string, senha: string): boolean {
    const user = this.users.find(u => u.email === email && u.senha === senha);

    if (user) {
      this.currentUser.set(user);
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('user_session', JSON.stringify(user));
      }

      // Redirecionamento baseado na role
      if (user.role === 'admin') {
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

  isAuthenticated(): boolean {
    return this.currentUser() !== null;
  }

  isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }

  isAluno(): boolean {
    return this.currentUser()?.role === 'aluno';
  }
}
