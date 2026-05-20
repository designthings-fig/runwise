## OBJETIVO

Definir os critérios obrigatórios para considerar:
- telas;
- componentes;
- hooks;
- serviços;
- funcionalidades;
- fluxos;

como FINALIZADOS.

---

# UMA FUNCIONALIDADE SÓ ESTÁ PRONTA QUANDO:

## 1. FUNCIONA CORRETAMENTE

- sem erros;
- sem crashes;
- sem warnings críticos;
- sem comportamento inconsistente.

---

# 2. SEGUE A ARQUITETURA

## Obrigatório:
- lógica separada da UI;
- hooks organizados;
- services separados;
- componentes reutilizáveis.

---

# 3. POSSUI BOA PERFORMANCE

## Obrigatório:
- evitar re-renderizações;
- listeners limpos corretamente;
- sensores controlados;
- atualização eficiente.

---

# 4. POSSUI RESPONSIVIDADE

## Deve funcionar:
- Android;
- diferentes tamanhos de tela;
- layouts adaptáveis.

---

# 5. POSSUI TRATAMENTO DE ESTADO

## Obrigatório:
- loading states;
- empty states;
- error states.

---

# 6. POSSUI TRATAMENTO DE ERRO

## APIs:
- try/catch;
- fallback;
- mensagens amigáveis.

## Sensores:
- validação;
- permissões;
- disponibilidade do dispositivo.

---

# 7. POSSUI COMPONENTIZAÇÃO

## Obrigatório:
- reutilização;
- componentes pequenos;
- responsabilidade única.

---

# 8. SEGUE O DESIGN SYSTEM

## Obrigatório:
- cores corretas;
- tipografia correta;
- espaçamento consistente;
- bordas padronizadas.

---

# 9. POSSUI UX CONSISTENTE

## Obrigatório:
- feedback visual;
- loading elegante;
- navegação clara;
- legibilidade alta.

---

# 10. POSSUI CÓDIGO LIMPO

## Obrigatório:
- nomes claros;
- estrutura organizada;
- sem código morto;
- sem comentários desnecessários.

---

# 11. SENSORES E LISTENERS

## Obrigatório:
- cleanup correto;
- listeners removidos;
- consumo controlado.

---

# 12. APIS

## Obrigatório:
- centralizadas em services;
- tratamento de erro;
- estrutura padronizada.

---

# 13. TESTE MANUAL

Toda funcionalidade deve ser:
- executada;
- validada;
- navegada;
- testada visualmente.

---

# UMA TELA SÓ ESTÁ PRONTA QUANDO:

- layout finalizado;
- UI consistente;
- navegação funcionando;
- dados conectados;
- performance aceitável;
- responsividade validada.

---

# UM COMPONENTE SÓ ESTÁ PRONTO QUANDO:

- é reutilizável;
- é desacoplado;
- possui props claras;
- não depende de lógica externa confusa.

---

# UM HOOK SÓ ESTÁ PRONTO QUANDO:

- abstrai lógica complexa;
- possui cleanup;
- possui retorno consistente;
- evita side effects desnecessários.

---

# UM SERVICE SÓ ESTÁ PRONTO QUANDO:

- encapsula integração externa;
- trata erros;
- possui estrutura consistente;
- é reutilizável.

---

# RESULTADO FINAL ESPERADO

Todo o projeto deve:
- parecer profissional;
- manter consistência;
- ser escalável;
- possuir arquitetura limpa;
- possuir excelente UX/UI.