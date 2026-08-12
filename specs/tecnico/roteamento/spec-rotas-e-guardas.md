# Spec Tecnica - Rotas e Guardas

## Objetivo
Corrigir configuracao de rotas e aplicar controle de acesso por autenticacao e role.

## Arquivos Alvo
- src/app/app.routes.ts
- src/app/guards/auth.guard.ts
- src/app/guards/admin.guard.ts
- src/app/guards/aluno.guard.ts

## Tarefas
1. Corrigir paths para formato Angular padrao (sem barra inicial).
2. Adicionar rota default para login.
3. Adicionar fallback para login.
4. Criar authGuard para bloquear nao autenticados.
5. Criar adminGuard para liberar apenas role=admin.
6. Criar alunoGuard para liberar apenas role=aluno.
7. Aplicar guardas nas rotas checkin e admin.

## Criterios Tecnicos
- rota admin bloqueia aluno e anonimo
- rota checkin bloqueia anonimo
- redirecionamentos funcionam sem loop
