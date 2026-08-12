# Spec Tecnica - Checkin Unico por Dia

## Objetivo
Garantir registro de uma presenca por aluno por dia.

## Arquivos Alvo
- src/app/services/presence/presence.service.ts
- src/app/components/checkin/checkin.ts
- src/app/components/checkin/checkin.html

## Tarefas
1. Bloquear duplicidade por alunoId + data.
2. Retornar status de registro (registrado, duplicado, invalido).
3. Ajustar feedback visual no componente para cada status.
4. Garantir que somente usuario autenticado role=aluno registre presenca.

## Criterios Tecnicos
- segundo clique no mesmo dia nao duplica lista
- estado visual indica checkin ja registrado
- lista permanece consistente no localStorage
