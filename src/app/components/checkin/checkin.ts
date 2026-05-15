import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { PresencaService } from '../../services/presence/presence.service';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-checkin',
  imports: [CommonModule],
  templateUrl: './checkin.html',
  styleUrl: './checkin.css',
})

export class CheckinComponent {
  private authService = inject(AuthService); // Injeta diretamente
  private presencaService = inject(PresencaService);

  user = this.authService.currentUser;

  // Verifica se este aluno logado já está na lista do service
  meuCheckin = computed(() =>
    this.presencaService.listaPresenca().find(p => p.alunoId === this.user()?.id)
  );

  jaFezCheckin = computed(() => !!this.meuCheckin());



  fazerCheckin() {
    this.presencaService.registrar(this.user());
  }

  logout() {
    this.authService.logout();
  }
}
