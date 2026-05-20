# RUNWISE — REFERÊNCIAS VISUAIS E DESIGN SYSTEM
## Identidade Visual, UI/UX e Direção Criativa

---

# 1. VISÃO VISUAL DO PROJETO

## Conceito Visual
O RunWise deve transmitir:

- tecnologia;
- movimento;
- performance;
- segurança;
- modernidade;
- inteligência em tempo real.

A interface deve parecer um aplicativo premium de fitness e monitoramento.

---

# 2. DIREÇÃO CRIATIVA

## Sensações que a interface deve transmitir

### Durante o uso:

- confiança;
- fluidez;
- energia;
- velocidade;
- clareza;
- controle;
- foco.

---

## Palavras-chave visuais

- futuristic
- premium
- minimal
- sporty
- smart
- dynamic
- neon
- glassmorphism
- dark interface
- realtime dashboard

---

# 3. REFERÊNCIAS VISUAIS

# 3.1 Nike Run Club

## Elementos importantes

- tipografia forte;
- métricas grandes;
- foco em performance;
- layout clean;
- UI esportiva;
- ritmo visual intenso.

---

## O que adaptar para o RunWise

- telas minimalistas durante corrida;
- dados grandes e legíveis;
- sensação de movimento;
- hierarquia visual forte.

---

# 3.2 Strava

## Elementos importantes

- dashboards claros;
- mapas bem integrados;
- gráficos objetivos;
- experiência social esportiva.

---

## O que adaptar para o RunWise

- cards estatísticos;
- histórico de corridas;
- estrutura de métricas;
- organização das informações.

---

# 3.3 Apple Fitness

## Elementos importantes

- animações suaves;
- feedback visual refinado;
- gráficos fluidos;
- visual premium.

---

## O que adaptar para o RunWise

- microinterações;
- animações suaves;
- fluidez da interface;
- transições.

---

# 3.4 Garmin Connect

## Elementos importantes

- dashboards técnicos;
- muitos dados organizados;
- indicadores inteligentes.

---

## O que adaptar para o RunWise

- indicadores ambientais;
- score inteligente;
- gráficos avançados.

---

# 4. ESTILO VISUAL PRINCIPAL

## Estética base

O RunWise deve utilizar:

- dark mode predominante;
- gradientes suaves;
- elementos translúcidos;
- brilho sutil;
- profundidade leve;
- UI moderna.

---

## Estilo recomendado

### Mistura de:

- Neo Brutalism leve;
- Glassmorphism leve;
- Minimalismo esportivo.

---

# 5. PALETA DE CORES

# 5.1 Cores Principais

## Background

```css
#0B0B0B
```

---

## Surface/Card

```css
#151515
```

---

## Primary Blue

```css
#3B82F6
```

---

## Neon Blue

```css
#60A5FA
```

---

## Success Green

```css
#10B981
```

---

## Danger Red

```css
#EF4444
```

---

## Warning Yellow

```css
#F59E0B
```

---

## Text Primary

```css
#FFFFFF
```

---

## Text Secondary

```css
#9CA3AF
```

---

# 5.2 Gradientes

## Gradiente Principal

```css
linear-gradient(135deg, #3B82F6, #60A5FA)
```

---

## Gradiente de Segurança

```css
linear-gradient(135deg, #10B981, #34D399)
```

---

## Gradiente de Alerta

```css
linear-gradient(135deg, #EF4444, #F87171)
```

---

# 6. TIPOGRAFIA

# Fonte Principal

## Sugestões

- Inter
- Poppins
- SF Pro Display

---

# Hierarquia Tipográfica

## Display Large

```css
font-size: 48px;
font-weight: 700;
```

Usado para:
- velocidade;
- cronômetro;
- distância.

---

## Heading

```css
font-size: 28px;
font-weight: 700;
```

---

## Title

```css
font-size: 20px;
font-weight: 600;
```

---

## Body

```css
font-size: 16px;
font-weight: 400;
```

---

## Caption

```css
font-size: 12px;
font-weight: 400;
```

---

# 7. ESPAÇAMENTO

# Escala de Espaçamento

```css
4px
8px
12px
16px
20px
24px
32px
40px
48px
```

---

# Regras

- manter consistência;
- evitar elementos apertados;
- utilizar respiro visual.

---

# 8. BORDAS E RAIOS

# Border Radius

## Small

```css
8px
```

---

## Medium

```css
16px
```

---

## Large

```css
24px
```

---

# Aplicações

- cards;
- botões;
- modais;
- gráficos.

---

# 9. SOMBRAS

# Shadow Style

## Cards

```css
shadow-color: #000;
shadow-opacity: 0.25;
shadow-radius: 10px;
```

---

## Glow Neon

```css
shadow-color: #3B82F6;
shadow-opacity: 0.4;
shadow-radius: 15px;
```

---

# 10. COMPONENTES PRINCIPAIS

# 10.1 Cards

## Características

- fundo escuro;
- bordas arredondadas;
- leve transparência;
- padding confortável;
- brilho suave.

---

## Tipos de cards

### WeatherCard

Exibe:
- clima;
- temperatura;
- umidade.

---

### SafetyCard

Exibe:
- nível de risco;
- luminosidade;
- alertas.

---

### RunStatsCard

Exibe:
- velocidade;
- distância;
- passos.

---

# 10.2 Botões

# Primary Button

## Características

- gradiente azul;
- texto branco;
- bordas arredondadas;
- leve glow.

---

# Secondary Button

## Características

- fundo escuro;
- borda clara;
- visual minimalista.

---

# Emergency Button

## Características

- vermelho;
- destaque visual;
- feedback forte.

---

# 10.3 Indicadores

# Risk Indicator

## Estados

### Seguro

```css
#10B981
```

---

### Médio

```css
#F59E0B
```

---

### Alto risco

```css
#EF4444
```

---

# 10.4 Inputs

## Características

- fundo escuro;
- borda suave;
- foco azul neon;
- padding confortável.

---

# 11. ESTILO DAS TELAS

# 11.1 Home Screen

## Objetivo visual

Dashboard inteligente.

---

## Estrutura visual

```text
Header
 ↓
Score principal
 ↓
Cards horizontais
 ↓
Mapa/clima
 ↓
Botão iniciar corrida
```

---

# 11.2 Run Screen

## Objetivo visual

Máxima legibilidade durante movimento.

---

## Características

- números grandes;
- poucos elementos;
- foco em velocidade;
- cronômetro gigante;
- mapa simplificado.

---

# 11.3 Safety Screen

## Objetivo visual

Transmitir segurança.

---

## Elementos

- indicadores;
- alertas;
- gráficos ambientais;
- cores de risco.

---

# 11.4 History Screen

## Objetivo visual

Dashboard analítico.

---

## Elementos

- gráficos;
- evolução;
- estatísticas;
- cards organizados.

---

# 12. ANIMAÇÕES

# Estilo de animação

As animações devem ser:

- suaves;
- rápidas;
- fluidas;
- modernas.

---

# Bibliotecas sugeridas

```bash
react-native-reanimated
moti
```

---

# Microinterações importantes

## Botões

- scale on press;
- glow animation.

---

## Cards

- fade in;
- slide up.

---

## Métricas

- animação numérica;
- atualização suave.

---

# 13. MAPAS

# Estilo do mapa

## Características

- dark map;
- linhas neon;
- rota destacada;
- visual limpo.

---

## Cores sugeridas

### Rota principal

```css
#3B82F6
```

---

### Rota secundária

```css
#60A5FA
```

---

# 14. GRÁFICOS

# Estilo visual

- linhas suaves;
- glow leve;
- gradientes;
- poucos elementos.

---

# Tipos de gráficos

## Evolução semanal

- linha.

---

## Distância

- barras.

---

## Score de corrida

- radial/progresso circular.

---

# 15. ÍCONES

# Biblioteca sugerida

```bash
@expo/vector-icons
```

---

# Estilo dos ícones

- minimalistas;
- outline;
- modernos.

---

# Sugestões

## Ionicons
## Lucide Icons
## Material Community Icons

---

# 16. FEEDBACK VISUAL

# Objetivo

O usuário deve sentir que:

- o app está vivo;
- sensores estão ativos;
- informações estão atualizando.

---

# Exemplos

- indicadores pulsando;
- dados atualizando suavemente;
- animações de carregamento;
- feedback em botões.

---

# 17. UX DURANTE CORRIDA

# Prioridades

- leitura rápida;
- poucos toques;
- contraste alto;
- foco total.

---

# Regras

## NÃO:

- poluir tela;
- usar textos pequenos;
- excesso de informações.

---

# 18. SISTEMA DE CORES POR STATUS

# Seguro

```css
#10B981
```

---

# Atenção

```css
#F59E0B
```

---

# Risco

```css
#EF4444
```

---

# Informação

```css
#3B82F6
```

---

# 19. DESIGN TOKENS

# Colors

```js
export const colors = {
  background: '#0B0B0B',
  surface: '#151515',
  primary: '#3B82F6',
  primaryLight: '#60A5FA',
  success: '#10B981',
  danger: '#EF4444',
  warning: '#F59E0B',
  textPrimary: '#FFFFFF',
  textSecondary: '#9CA3AF',
};
```

---

# Spacing

```js
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};
```

---

# Radius

```js
export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  full: 999,
};
```

---

# Typography

```js
export const typography = {
  display: 48,
  heading: 28,
  title: 20,
  body: 16,
  caption: 12,
};
```

---

# 20. DIRETRIZES PARA O CODEX

# Objetivo

O Codex deve utilizar este documento para:

- manter consistência visual;
- seguir o design system;
- reutilizar estilos;
- preservar identidade visual.

---

# O visual do projeto deve parecer:

- profissional;
- moderno;
- premium;
- escalável;
- próximo de apps reais do mercado.

