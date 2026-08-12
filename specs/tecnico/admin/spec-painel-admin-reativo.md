# Spec Tecnica - Painel Admin Reativo

## Objetivo
Manter painel admin sincronizado com a lista de presencas em tempo real.

## Arquivos Alvo
- src/app/components/admin/admin.ts
- src/app/components/admin/admin.html
- src/app/services/presence/presence.service.ts

## Tarefas
1. Consumir signal de presenca diretamente no admin.
2. Exibir total de presentes do dia.
3. Ordenar lista por horario mais recente primeiro.
4. Garantir mensagem de estado vazio.

## Criterios Tecnicos
- admin atualiza ao registrar novo checkin
- total exibido e coerente com a lista
- tabela renderiza corretamente com e sem dados
