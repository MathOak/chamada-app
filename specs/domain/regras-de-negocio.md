# Regras de Negocio do Sistema

## Objetivo
Consolidar todas as regras de negocio da aplicacao de chamada com login, checkin e painel administrativo.

## Escopo
- Autenticacao de usuarios
- Controle de acesso por perfil
- Registro de checkin
- Visualizacao de presencas no painel admin
- Persistencia de sessao e dados de chamada

## Entidades de Negocio

### Usuario
Campos obrigatorios:
- id
- nome
- email
- senha
- role

Valores aceitos para role:
- aluno
- admin

### Presenca
Campos obrigatorios:
- alunoId
- nome
- data
- horario

## Regras de Autenticacao
1. O login deve validar email e senha contra base JSON de usuarios validada.
2. Usuario com credenciais invalidas nao pode iniciar sessao.
3. Em falha de login, exibir mensagem unica e objetiva.
4. Em sucesso, persistir sessao para manter acesso apos refresh.
5. Logout deve limpar sessao e redirecionar para login.

## Regras de Autorizacao
1. Somente usuario autenticado pode acessar areas protegidas.
2. Somente role=admin pode acessar painel admin.
3. Role=aluno nao pode acessar painel admin.
4. Usuario nao autenticado nao pode acessar checkin nem admin.
5. Em tentativa de acesso indevido, redirecionar para rota permitida.

## Regras de Fluxo por Perfil
1. Login com role=admin deve redirecionar para admin.
2. Login com role=aluno deve redirecionar para checkin.
3. Usuario admin nao executa checkin de aluno.
4. Usuario aluno nao acessa funcoes administrativas.

## Regras de Checkin
1. Apenas aluno autenticado pode registrar checkin.
2. Cada aluno pode registrar somente um checkin por dia.
3. Checkin deve registrar data e horario do momento da acao.
4. Apos checkin valido, o botao de checkin deve ser ocultado.
5. Apos checkin valido, sistema deve exibir confirmacao visual.

## Regras do Painel Admin
1. Painel deve exibir total de presencas do dia.
2. Painel deve exibir lista de checkins com nome, data e horario.
3. Lista deve refletir novos checkins sem recarga manual.
4. Quando nao houver presencas, exibir estado vazio.

## Regras de Dados e Integridade
1. JSON de usuarios deve seguir schema minimo da entidade Usuario.
2. Registro de presenca deve seguir schema minimo da entidade Presenca.
3. Sistema nao deve inserir presenca duplicada para mesmo aluno na mesma data.
4. Dados de sessao e chamada devem ser persistidos no cliente (localStorage).

## Cenarios Obrigatorios

### Cenario 1 - Aluno faz login e checkin
1. Aluno informa credenciais validas.
2. Sistema redireciona para checkin.
3. Aluno confirma presenca.
4. Sistema registra presenca unica do dia.

### Cenario 2 - Admin visualiza painel
1. Admin informa credenciais validas.
2. Sistema redireciona para painel admin.
3. Sistema mostra total e lista atualizada de presencas.

### Cenario 3 - Bloqueio de acesso indevido
1. Aluno tenta acessar rota admin.
2. Sistema bloqueia o acesso.
3. Sistema redireciona para rota permitida.

## Criterios de Aceite de Negocio
- Login valida usuarios por JSON.
- Somente admin acessa painel admin.
- Aluno autenticado realiza checkin unico por dia.
- Presenca registrada aparece no painel admin.
- Sessao permanece apos refresh e encerra no logout.
