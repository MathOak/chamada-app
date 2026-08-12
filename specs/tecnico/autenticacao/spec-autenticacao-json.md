# Spec Tecnica - Autenticacao por JSON

## Objetivo
Implementar autenticacao usando base de usuarios em JSON validado.

## Arquivos Alvo
- public/data/users.json
- src/app/services/auth/auth.service.ts

## Tarefas
1. Criar users.json com usuarios e roles validos.
2. Definir interface TypeScript de Usuario.
3. Carregar usuarios do JSON na inicializacao do AuthService.
4. Validar estrutura minima antes de aceitar dados.
5. Manter fallback seguro para lista vazia em erro.

## Criterios Tecnicos
- login funciona com dados do JSON
- erro de parse/estrutura nao quebra app
- sessao continua persistida em localStorage
