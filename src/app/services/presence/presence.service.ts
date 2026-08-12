import { Injectable, Inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AppUser } from '../auth/auth.service';

export interface Presenca {
  alunoId: number;
  nome: string;
  dataKey: string;
  data: string;
  horario: string;
}

export type RegistroStatus = 'registrado' | 'duplicado' | 'invalido';

@Injectable({
  providedIn: 'root'
})
export class PresencaService {
  // Lista de presença reativa
  listaPresenca = signal<Presenca[]>([]);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      const salva = localStorage.getItem('chamada_diaria');
      if (salva) {
        const lista = JSON.parse(salva) as Array<Partial<Presenca>>;
        const normalizada = lista
          .filter((item) => typeof item.alunoId === 'number' && typeof item.nome === 'string')
          .map((item) => {
            const data = typeof item.data === 'string' ? item.data : this.getDataLocal(new Date());
            const dataKey = typeof item.dataKey === 'string' ? item.dataKey : this.dataParaKey(data);
            const horario = typeof item.horario === 'string' ? item.horario : this.getHorarioLocal(new Date());

            return {
              alunoId: item.alunoId as number,
              nome: item.nome as string,
              data,
              dataKey,
              horario,
            };
          });

        this.listaPresenca.set(normalizada);
      }
    }
  }

  private getDataKeyAtual(): string {
    return new Date().toISOString().slice(0, 10);
  }

  private dataParaKey(dataTexto: string): string {
    const partes = dataTexto.split('/');
    if (partes.length === 3) {
      const [dia, mes, ano] = partes;
      return `${ano}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
    }
    return this.getDataKeyAtual();
  }

  private getDataLocal(data: Date): string {
    return data.toLocaleDateString('pt-BR');
  }

  private getHorarioLocal(data: Date): string {
    return data.toLocaleTimeString('pt-BR');
  }

  jaRegistradoHoje(alunoId: number): boolean {
    const dataKeyAtual = this.getDataKeyAtual();
    return this.listaPresenca().some((item) => item.alunoId === alunoId && item.dataKey === dataKeyAtual);
  }

  listaDoDia(): Presenca[] {
    const dataKeyAtual = this.getDataKeyAtual();
    return this.listaPresenca()
      .filter((item) => item.dataKey === dataKeyAtual)
      .slice()
      .sort((a: Presenca, b: Presenca) => b.horario.localeCompare(a.horario));
  }

  registrar(aluno: AppUser | null): RegistroStatus {
    if (!aluno || aluno.role !== 'aluno') {
      return 'invalido';
    }

    if (this.jaRegistradoHoje(aluno.id)) {
      return 'duplicado';
    }

    const agora = new Date();
    const dataKey = this.getDataKeyAtual();
    const novaPresenca: Presenca = {
      alunoId: aluno.id,
      nome: aluno.nome,
      dataKey,
      data: this.getDataLocal(agora),
      horario: this.getHorarioLocal(agora)
    };

    // Atualiza o sinal e o localStorage
    this.listaPresenca.update(lista => {
      const novaLista = [...lista, novaPresenca];
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('chamada_diaria', JSON.stringify(novaLista));
      }
      return novaLista;
    });

    return 'registrado';
  }
}
