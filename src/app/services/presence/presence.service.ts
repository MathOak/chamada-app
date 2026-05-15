import { Injectable, Inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface Presenca {
  alunoId: number;
  nome: string;
  data: string;
  horario: string;
}

@Injectable({
  providedIn: 'root'
})
export class PresencaService {
  // Lista de presença reativa
  listaPresenca = signal<Presenca[]>([]);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      const salva = localStorage.getItem('chamada_diaria');
      if (salva) this.listaPresenca.set(JSON.parse(salva));
    }
  }

  registrar(aluno: any) {
    const agora = new Date();
    const novaPresenca: Presenca = {
      alunoId: aluno.id,
      nome: aluno.nome,
      data: agora.toLocaleDateString(),
      horario: agora.toLocaleTimeString()
    };

    // Atualiza o sinal e o localStorage
    this.listaPresenca.update(lista => {
      const novaLista = [...lista, novaPresenca];
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('chamada_diaria', JSON.stringify(novaLista));
      }
      return novaLista;
    });
  }
}
