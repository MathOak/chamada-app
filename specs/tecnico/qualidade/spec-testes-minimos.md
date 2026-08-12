# Spec Tecnica - Testes Minimos

## Objetivo
Cobrir regras criticas com testes unitarios.

## Arquivos Alvo
- src/app/services/auth/auth.service.spec.ts
- src/app/services/presence/presence.service.spec.ts
- src/app/guards/*.spec.ts

## Tarefas
1. Testar login aluno, login admin e login invalido.
2. Testar logout e limpeza de sessao.
3. Testar bloqueio de acesso sem login.
4. Testar bloqueio por role incorreta.
5. Testar checkin unico por dia.

## Criterios Tecnicos
- cenarios criticos cobertos
- regressao principal protegida
- execucao de testes sem falhas
