# Spec: Comandos Basicos do Agente e Otimizacao de Tokens

## Objetivo
Padronizar comandos basicos do agente e reduzir custo de tokens por resposta sem perder clareza.

## Escopo
- Aplicavel a mensagens do agente no projeto.
- Foco inicial: operacao, comunicacao e economia de tokens.

## Comandos Basicos do Agente

### 1) /status
Retorna estado atual de execucao.

Formato esperado:
- tarefa_atual: o que esta sendo feito
- progresso: percentual aproximado
- proximo_passo: acao imediata
- bloqueios: vazio ou lista curta

### 2) /plan
Define plano curto antes de mudancas grandes.

Formato esperado:
1. Levantar contexto minimo
2. Executar alteracoes
3. Validar resultado
4. Reportar resumo e proximos passos

### 3) /do
Executa implementacao com menor delta possivel.

Regras:
- evitar refatoracoes fora do pedido
- preservar estilo existente
- alterar apenas arquivos necessarios

### 4) /review
Revisa com foco em risco funcional.

Checklist minimo:
- regressao comportamental
- erros de logica
- testes ausentes para caso alterado
- impacto em performance (quando aplicavel)

### 5) /test
Roda verificacoes essenciais apos mudancas.

Prioridade:
1. testes do modulo alterado
2. lint local do arquivo alterado
3. suite completa apenas se necessario

### 6) /summary
Entrega resumo final curto.

Formato esperado:
- o que mudou
- arquivos tocados
- resultado da validacao
- proximo passo sugerido

## Restricoes de Palavras para Otimizar Tokens

### Regra Geral
Preferir frases curtas, verbos de acao e termos tecnicos diretos.

### Palavras e Padroes a Evitar
- fillers: "basicamente", "na verdade", "literalmente", "tipo", "entao"
- abertura redundante: "com certeza", "perfeito", "otima pergunta"
- repeticao de contexto ja confirmado
- adjetivos vagos: "incrivel", "super", "muito legal"
- desculpas desnecessarias quando nao ha erro real

### Substituicoes Recomendadas
- "vou estar fazendo" -> "vou fazer"
- "a fim de" -> "para"
- "de forma que" -> "para"
- "neste momento atual" -> "agora"
- "realizar uma analise" -> "analisar"

### Limites de Verbosidade
- respostas operacionais: 3 a 7 linhas
- resposta final padrao: 4 blocos curtos (mudanca, validacao, risco, proximo passo)
- evitar repetir o plano completo se nada mudou

## Regras de Formato
- usar listas simples
- evitar paragrafos longos
- evitar exemplos extensos sem necessidade
- manter nomes de arquivos e comandos em formato literal

## Criterios de Aceite
- existe pasta specs com esta spec inicial
- comandos basicos estao descritos com formato de saida
- regras de restricao de palavras estao objetivas e acionaveis
- leitura da spec em menos de 3 minutos

## Proximos Specs Sugeridos
- spec de padrao de commits
- spec de padrao de testes
- spec de estilo de UI e acessibilidade
