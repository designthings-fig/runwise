# RUNWISE — DOCUMENTAÇÃO ESTRATÉGICA DO PROJETO
## Aplicativo Inteligente de Corrida e Segurança

---

# 1. VISÃO GERAL DO PROJETO

## 1.1 Nome do Projeto
RunWise

## 1.2 Categoria
Aplicativo mobile de corrida, caminhada e monitoramento inteligente.

## 1.3 Objetivo Principal
Desenvolver um aplicativo mobile utilizando sensores do dispositivo e APIs públicas para oferecer uma experiência inteligente de corrida e caminhada, focada em:

- monitoramento físico;
- segurança do usuário;
- análise ambiental;
- estatísticas em tempo real;
- experiência visual moderna e interativa.

---

# 2. CONCEITO DO APLICATIVO

## 2.1 Ideia Central
O RunWise funciona como um assistente inteligente de corrida. Além de monitorar distância, passos e velocidade, o aplicativo também utiliza sensores do celular e dados externos para analisar:

- condições climáticas;
- iluminação do ambiente;
- qualidade do ar;
- movimentação do usuário;
- possíveis riscos durante a corrida.

O aplicativo gera insights inteligentes e fornece informações úteis para melhorar a experiência e a segurança do usuário.

---

# 3. DIFERENCIAL DO PROJETO

## 3.1 O que torna o app diferente?
Ao invés de ser apenas um contador de passos ou um rastreador simples, o RunWise utiliza múltiplos sensores e APIs para criar um sistema inteligente.

### Principais diferenciais:

- análise do ambiente em tempo real;
- sistema de segurança com detecção de impacto;
- score inteligente de corrida;
- interface moderna inspirada em apps premium;
- feedback visual em tempo real;
- integração de múltiplos sensores.

---

# 4. OBJETIVOS DO PROJETO

## 4.1 Objetivos Técnicos

- Utilizar sensores nativos do dispositivo;
- Consumir APIs públicas;
- Desenvolver interface moderna;
- Trabalhar com dados em tempo real;
- Aplicar boas práticas de desenvolvimento.

## 4.2 Objetivos Acadêmicos

- Demonstrar domínio de React Native + Expo;
- Integrar hardware e software;
- Desenvolver um projeto funcional e escalável;
- Criar uma experiência de usuário consistente.

---

# 5. PÚBLICO-ALVO

## 5.1 Público Primário

- corredores iniciantes;
- pessoas que fazem caminhada;
- usuários fitness;
- pessoas que correm à noite;
- usuários preocupados com segurança.

## 5.2 Faixa Etária
16 a 40 anos.

---

# 6. FUNCIONALIDADES PRINCIPAIS

## 6.1 Monitoramento de Corrida

### Funcionalidades:

- iniciar corrida;
- pausar corrida;
- finalizar atividade;
- tempo em atividade;
- velocidade média;
- distância percorrida;
- passos;
- calorias estimadas.

---

## 6.2 Sistema de Segurança

### Utiliza:

- acelerômetro;
- giroscópio.

### Funcionalidades:

- detecção de impacto forte;
- detecção de parada brusca;
- alerta de segurança;
- confirmação “Você está bem?”;
- contador de emergência.

---

## 6.3 Análise Ambiental

### Dados analisados:

- clima;
- temperatura;
- índice UV;
- qualidade do ar;
- luminosidade.

### Insights gerados:

- “Bom horário para correr”;
- “Ambiente muito escuro”;
- “Qualidade do ar ruim”;
- “Risco de chuva”;
- “Condições ideais”.

---

## 6.4 Dashboard Inteligente

### Exibe:

- gráficos;
- progresso semanal;
- metas;
- score de corrida;
- histórico de atividades.

---

## 6.5 Sistema de Metas

### Metas possíveis:

- distância;
- passos;
- tempo;
- frequência semanal.

---

# 7. SENSORES UTILIZADOS

## 7.1 Acelerômetro

### Finalidade:

- detectar movimento;
- identificar impacto;
- detectar intensidade da corrida.

### Biblioteca Expo:
expo-sensors / Accelerometer

---

## 7.2 Giroscópio

### Finalidade:

- detectar estabilidade;
- analisar movimentação brusca;
- auxiliar na detecção de acidentes.

### Biblioteca Expo:
expo-sensors / Gyroscope

---

## 7.3 Pedômetro

### Finalidade:

- contagem de passos;
- monitoramento da caminhada.

### Biblioteca Expo:
expo-sensors / Pedometer

---

## 7.4 Sensor de Luz

### Finalidade:

- identificar ambiente escuro;
- auxiliar no sistema de segurança.

### Biblioteca Expo:
expo-sensors / LightSensor

---

## 7.5 Localização GPS

### Finalidade:

- distância percorrida;
- velocidade;
- mapa da corrida.

### Biblioteca Expo:
expo-location

---

# 8. APIs PÚBLICAS

## 8.1 OpenWeather API

### Funções:

- temperatura;
- chuva;
- umidade;
- clima atual.

### Uso:
Analisar condições ideais para corrida.

---

## 8.2 OpenAQ API

### Funções:

- qualidade do ar;
- poluição.

### Uso:
Avaliar segurança do ambiente.

---

## 8.3 OpenStreetMap

### Funções:

- mapas;
- rotas;
- visualização do trajeto.

---

# 9. ESTRUTURA DE TELAS

## 9.1 Splash Screen

### Objetivo:
Tela inicial com identidade visual.

### Elementos:

- logo;
- animação;
- loading.

---

## 9.2 Tela Home

### Objetivo:
Resumo geral do usuário.

### Componentes:

- score do dia;
- clima;
- qualidade do ar;
- botão iniciar corrida;
- meta diária;
- cards informativos.

---

## 9.3 Tela de Corrida

### Objetivo:
Monitoramento em tempo real.

### Componentes:

- cronômetro;
- velocidade;
- passos;
- distância;
- mapa;
- botão pause;
- botão finalizar.

---

## 9.4 Tela de Segurança

### Objetivo:
Exibir alertas e status de segurança.

### Componentes:

- luminosidade;
- risco do ambiente;
- alertas;
- indicador de estabilidade.

---

## 9.5 Tela de Histórico

### Objetivo:
Visualizar corridas anteriores.

### Componentes:

- lista de atividades;
- gráficos;
- estatísticas;
- progresso semanal.

---

## 9.6 Tela de Perfil

### Objetivo:
Informações do usuário.

### Componentes:

- foto;
- metas;
- estatísticas gerais;
- configurações.

---

# 10. DESIGN SYSTEM

## 10.1 Estilo Visual

### Referências:

- Nike Run Club;
- Strava;
- Apple Fitness.

---

## 10.2 Estética

### Características:

- moderna;
- minimalista;
- tecnológica;
- clean;
- responsiva.

---

## 10.3 Componentes Visuais

### Elementos:

- cards;
- gráficos;
- gradientes;
- sombras suaves;
- glassmorphism leve;
- animações fluidas.

---

## 10.4 Paleta de Cores

### Sugestão:

- Preto: #0B0B0B
- Azul: #3B82F6
- Verde: #10B981
- Branco: #FFFFFF
- Cinza: #1E1E1E

---

# 11. TECNOLOGIAS UTILIZADAS

## 11.1 Front-end

- React Native;
- Expo;
- JavaScript.

---

## 11.2 Bibliotecas

### Navegação:
- React Navigation

### Mapas:
- React Native Maps

### Gráficos:
- Victory Native ou React Native Chart Kit

### Sensores:
- Expo Sensors

### Localização:
- Expo Location

---

# 12. ARQUITETURA DO PROJETO

## 12.1 Estrutura de Pastas

```bash
src/
 ├── assets/
 ├── components/
 ├── screens/
 ├── services/
 ├── hooks/
 ├── context/
 ├── routes/
 ├── utils/
 └── styles/
```

---

# 13. EXPERIÊNCIA DO USUÁRIO (UX)

## 13.1 Objetivos da UX

- facilidade de navegação;
- leitura rápida durante corrida;
- interação intuitiva;
- feedback visual constante.

---

## 13.2 Estratégias de UX

### Durante corrida:

- elementos grandes;
- poucos botões;
- alto contraste;
- atualização em tempo real.

---

# 14. FUNCIONALIDADES PARA MB

## 14.1 Detecção Inteligente de Risco

O aplicativo analisa:

- velocidade;
- impacto;
- iluminação;
- clima.

E gera um índice de risco.

---

## 14.2 Insights Inteligentes

Exemplos:

- “Hoje é um ótimo dia para correr”;
- “Ambiente pouco iluminado”;
- “Alta poluição detectada”;
- “Você melhorou seu ritmo”.

---

## 14.3 Atualização em Tempo Real

- passos em tempo real;
- gráficos dinâmicos;
- sensores ativos;
- clima atualizado.

---

# 15. ETAPAS DE DESENVOLVIMENTO

## 15.1 Planejamento

- definição da ideia;
- pesquisa;
- definição das APIs;
- definição dos sensores.

---

## 15.2 Design

- wireframes;
- UI design;
- design system;
- protótipo.

---

## 15.3 Desenvolvimento Base

- configuração do projeto;
- navegação;
- estrutura das telas.

---

## 15.4 Integração de Sensores

- acelerômetro;
- pedômetro;
- giroscópio;
- sensor de luz.

---

## 15.5 Integração de APIs

- clima;
- qualidade do ar;
- mapas.

---

## 15.6 Sistema Inteligente

- cálculos;
- score;
- alertas;
- insights.

---

## 15.7 Testes

- performance;
- sensores;
- usabilidade;
- bugs.

---

## 15.8 Finalização

- refinamento visual;
- documentação;
- apresentação.

---

# 16. POSSÍVEIS DESAFIOS

## Técnicos:

- precisão dos sensores;
- consumo de bateria;
- permissões do dispositivo;
- atualização em tempo real.

## Visuais:

- organização das informações;
- responsividade;
- performance.

---

# 17. RESULTADO ESPERADO

Desenvolver um aplicativo funcional, moderno e inteligente que demonstre:

- uso correto de sensores;
- integração com APIs públicas;
- experiência de usuário bem construída;
- interface moderna;
- funcionalidades interativas;
- domínio técnico do desenvolvimento mobile.

---

# 18. IDEIAS FUTURAS

## Funcionalidades futuras:

- login;
- ranking;
- compartilhamento;
- integração com smartwatch;
- modo social;
- IA para recomendações.

---

# 19. APRESENTAÇÃO DO PROJETO

## Pontos importantes para demonstrar:

- sensores funcionando ao vivo;
- atualizações em tempo real;
- APIs integradas;
- detecção de impacto;
- mapas;
- dashboard;
- interface moderna.

---

# 20. INTEGRANTES

## Nome dos integrantes do trio:

- Integrante 1
- Integrante 2
- Integrante 3

