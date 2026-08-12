import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { PresencaService, RegistroStatus } from '../../services/presence/presence.service';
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
  statusRegistro: RegistroStatus | null = null;

  user = this.authService.currentUser;

  // Verifica se este aluno logado ja registrou no dia atual.
  meuCheckin = computed(() =>
    this.presencaService.listaDoDia().find((p) => p.alunoId === this.user()?.id)
  );

  jaFezCheckin = computed(() => !!this.meuCheckin());



  fazerCheckin() {
    this.statusRegistro = this.presencaService.registrar(this.user());
  }

  logout() {
    this.authService.logout();
  }
}
