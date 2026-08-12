import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';
import { PresencaService } from '../../services/presence/presence.service';

@Component({
  selector: 'app-admin',
  imports: [CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class AdminComponent {

  private authService = inject(AuthService); // Injeta diretamente
  private presencaService = inject(PresencaService);

  lista = computed(() => this.presencaService.listaDoDia());
  totalPresentes = computed(() => this.lista().length);

  logout() {
    this.authService.logout();
  }
}
