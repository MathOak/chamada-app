# Estrutura de Specs

Este diretorio segue arquitetura por dominio e por feature tecnica.

## Dominio
- domain/regras-de-negocio.md

Regra:
- todas as regras de negocio do sistema devem ficar apenas em domain/regras-de-negocio.md

## Tecnico
Specs tecnicas devem ser separadas por feature/tema:
- tecnico/autenticacao/spec-autenticacao-json.md
- tecnico/roteamento/spec-rotas-e-guardas.md
- tecnico/checkin/spec-checkin-unico.md
- tecnico/admin/spec-painel-admin-reativo.md
- tecnico/qualidade/spec-testes-minimos.md

## Governanca
- agent-comandos-basicos.md

Uso recomendado:
1. revisar domain/regras-de-negocio.md
2. escolher spec tecnica por feature
3. executar implementacao incremental
