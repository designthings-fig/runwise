# RUNWISE — DOCUMENTAÇÃO TÉCNICA
## Arquitetura e Planejamento de Desenvolvimento

---

# 1. OBJETIVO TÉCNICO

## Objetivo Geral
Desenvolver um aplicativo mobile utilizando React Native + Expo com integração de sensores nativos do dispositivo e APIs públicas em tempo real.

O aplicativo deve:

- monitorar corridas e caminhadas;
- consumir dados externos;
- trabalhar com sensores do smartphone;
- exibir dados em tempo real;
- possuir arquitetura escalável;
- manter boa performance;
- seguir boas práticas de desenvolvimento.

---

# 2. STACK PRINCIPAL

## Front-end

- React Native
- Expo
- JavaScript

---

## Navegação

- React Navigation

Pacotes:

```bash
npm install @react-navigation/native
npm install @react-navigation/native-stack
npm install @react-navigation/bottom-tabs
```

---

## Sensores

Biblioteca:

```bash
npx expo install expo-sensors
```

Sensores utilizados:

- Accelerometer
- Gyroscope
- Pedometer
- LightSensor

---

## Localização

```bash
npx expo install expo-location
```

---

## Mapas

```bash
npx expo install react-native-maps
```

---

## Requisições HTTP

```bash
npm install axios
```

---

## Gráficos

Opções:

```bash
npm install react-native-chart-kit
```

ou

```bash
npm install victory-native
```

---

## Animações

```bash
npx expo install react-native-reanimated
```

---

## Ícones

```bash
npx expo install @expo/vector-icons
```

---

# 3. ARQUITETURA DO PROJETO

# Estrutura de Pastas

```bash
src/
 ├── assets/
 │
 ├── components/
 │   ├── cards/
 │   ├── charts/
 │   ├── buttons/
 │   ├── modals/
 │   ├── maps/
 │   └── indicators/
 │
 ├── screens/
 │   ├── Home/
 │   ├── Run/
 │   ├── History/
 │   ├── Safety/
 │   └── Profile/
 │
 ├── services/
 │   ├── api/
 │   ├── sensors/
 │   ├── location/
 │   └── calculations/
 │
 ├── hooks/
 │
 ├── context/
 │
 ├── routes/
 │
 ├── styles/
 │
 ├── utils/
 │
 └── constants/
```

---

# 4. PADRÕES DE DESENVOLVIMENTO

## Convenções

### Componentes

PascalCase:

```bash
RunCard.js
WeatherCard.js
SafetyIndicator.js
```

---

### Hooks

camelCase com prefixo use:

```bash
useWeather.js
useRunTracking.js
useSensors.js
```

---

### Serviços

```bash
weatherService.js
locationService.js
sensorService.js
```

---

# 5. GERENCIAMENTO DE ESTADO

## Estratégia Inicial

Utilizar:

- Context API
- useState
- useEffect

---

## Contextos previstos

### RunContext

Responsável por:

- corrida ativa;
- tempo;
- passos;
- distância;
- velocidade.

---

### SensorContext

Responsável por:

- acelerômetro;
- giroscópio;
- luz;
- monitoramento em tempo real.

---

### UserContext

Responsável por:

- perfil;
- metas;
- preferências.

---

# 6. FLUXO PRINCIPAL DO APLICATIVO

# Fluxo Base

```text
Usuário abre app
      ↓
Home carrega dados climáticos
      ↓
Sensores iniciam monitoramento
      ↓
Usuário inicia corrida
      ↓
GPS + sensores começam coleta
      ↓
Dados atualizam em tempo real
      ↓
Sistema analisa risco
      ↓
Usuário finaliza corrida
      ↓
Dados são armazenados
```

---

# 7. ESTRUTURA DAS TELAS

# 7.1 HomeScreen

## Responsabilidades

- buscar clima;
- buscar qualidade do ar;
- exibir resumo diário;
- iniciar corrida.

---

## Dados necessários

```js
{
  weather,
  airQuality,
  runScore,
  dailyGoal,
  todaySteps
}
```

---

# 7.2 RunScreen

## Responsabilidades

- monitorar corrida;
- exibir mapa;
- atualizar sensores;
- calcular métricas.

---

## Dados monitorados

```js
{
  duration,
  distance,
  speed,
  calories,
  steps,
  route,
  acceleration,
  riskLevel
}
```

---

# 7.3 SafetyScreen

## Responsabilidades

- monitorar segurança;
- detectar impacto;
- exibir alertas.

---

## Dados monitorados

```js
{
  lightLevel,
  impactDetected,
  motionStability,
  environmentRisk
}
```

---

# 7.4 HistoryScreen

## Responsabilidades

- listar corridas;
- gerar gráficos;
- mostrar evolução.

---

# 8. APIs UTILIZADAS

# 8.1 OpenWeather API

## Endpoint principal

```bash
https://api.openweathermap.org/data/2.5/weather
```

---

## Dados utilizados

```js
{
  temp,
  humidity,
  weather,
  wind,
  rain
}
```

---

## Serviço sugerido

```js
services/api/weatherService.js
```

---

# 8.2 OpenAQ API

## Objetivo

Buscar qualidade do ar.

---

## Dados utilizados

```js
{
  pm25,
  pm10,
  ozone,
  co2
}
```

---

# 8.3 OpenStreetMap

## Objetivo

Renderização de mapas e rotas.

---

# 9. SENSORES

# 9.1 Accelerometer

## Objetivo

- detectar movimento;
- detectar impacto;
- calcular intensidade.

---

## Frequência sugerida

```js
Accelerometer.setUpdateInterval(100)
```

---

## Estrutura esperada

```js
{
  x,
  y,
  z
}
```

---

# 9.2 Gyroscope

## Objetivo

- estabilidade;
- movimentação brusca.

---

## Estrutura esperada

```js
{
  x,
  y,
  z
}
```

---

# 9.3 Pedometer

## Objetivo

Contagem de passos.

---

## Dados

```js
{
  steps
}
```

---

# 9.4 LightSensor

## Objetivo

Identificar ambiente escuro.

---

## Estrutura

```js
{
  illuminance
}
```

---

# 10. GPS E LOCALIZAÇÃO

## Permissões

```js
Location.requestForegroundPermissionsAsync()
```

---

## Dados utilizados

```js
{
  latitude,
  longitude,
  speed,
  altitude
}
```

---

## Atualização contínua

```js
Location.watchPositionAsync()
```

---

# 11. SISTEMA DE DETECÇÃO DE IMPACTO

# Objetivo

Detectar possíveis acidentes durante corrida.

---

# Estratégia

Analisar:

- aceleração extrema;
- parada brusca;
- ausência de movimento.

---

# Exemplo lógico

```text
Impacto forte detectado
        ↓
Movimento reduzido
        ↓
Abrir modal de segurança
        ↓
Usuário confirma estado
```

---

# Estrutura esperada

```js
{
  impactLevel,
  movementAfterImpact,
  dangerDetected
}
```

---

# 12. SISTEMA DE SCORE INTELIGENTE

# Objetivo

Gerar um índice de qualidade para corrida.

---

# Variáveis utilizadas

- clima;
- temperatura;
- poluição;
- iluminação;
- intensidade.

---

# Exemplo

```text
Clima bom = +20
Boa iluminação = +15
Alta poluição = -25
```

---

# Resultado

```js
{
  runScore: 82,
  environmentStatus: 'Good'
}
```

---

# 13. COMPONENTIZAÇÃO

# Componentes principais

## Cards

```bash
WeatherCard
RunStatsCard
SafetyCard
GoalCard
```

---

## Indicadores

```bash
RiskIndicator
LightIndicator
SpeedIndicator
```

---

## Botões

```bash
PrimaryButton
PauseButton
EmergencyButton
```

---

# 14. HOOKS CUSTOMIZADOS

# useWeather

Responsável por:

- buscar clima;
- atualizar dados.

---

# useLocation

Responsável por:

- GPS;
- velocidade;
- rota.

---

# useSensors

Responsável por:

- acelerômetro;
- giroscópio;
- luz.

---

# useRunTracking

Responsável por:

- iniciar corrida;
- pausar;
- finalizar;
- calcular métricas.

---

# 15. MODELAGEM DE DADOS

# Estrutura de corrida

```js
{
  id,
  date,
  duration,
  distance,
  steps,
  calories,
  averageSpeed,
  route,
  riskLevel,
  runScore
}
```

---

# Estrutura de usuário

```js
{
  name,
  age,
  weight,
  dailyGoal,
  preferredTheme
}
```

---

# 16. PERSISTÊNCIA DE DADOS

# Estratégia inicial

Utilizar:

```bash
npx expo install @react-native-async-storage/async-storage
```

---

# Dados armazenados

- histórico;
- metas;
- configurações;
- preferências.

---

# 17. PERFORMANCE

# Estratégias

- reduzir frequência de sensores;
- evitar re-renderizações;
- memoização;
- atualização controlada.

---

# Possíveis problemas

- alto consumo de bateria;
- excesso de listeners;
- atualização excessiva do GPS.

---

# 18. RESPONSIVIDADE

# Estratégia

- Flexbox;
- porcentagens;
- Dimensions API.

---

# 19. SEGURANÇA E PERMISSÕES

# Permissões necessárias

## Localização

```js
ACCESS_FINE_LOCATION
```

---

## Sensores

Permissões do Expo Sensors.

---

# Fluxo esperado

```text
Usuário abre app
      ↓
Solicitar permissões
      ↓
Validar acesso
      ↓
Iniciar monitoramento
```

---

# 20. UX TÉCNICA

# Objetivos

- atualizações rápidas;
- leitura fácil;
- poucos toques;
- acessibilidade visual.

---

# Estratégias

## Durante corrida

- números grandes;
- contraste alto;
- UI simplificada.

---

# 21. DESIGN TÉCNICO

# Paleta sugerida

```css
Background: #0B0B0B
Primary: #3B82F6
Success: #10B981
Danger: #EF4444
Card: #1E1E1E
Text: #FFFFFF
```

---

# Tipografia

## Sugestão

- Inter
- Poppins

---

# 22. ROADMAP TÉCNICO

# FASE 1 — Estrutura Base

## Objetivos

- iniciar projeto;
- configurar navegação;
- criar telas base.

---

# FASE 2 — Sensores

## Objetivos

- acelerômetro;
- pedômetro;
- giroscópio;
- luz.

---

# FASE 3 — GPS

## Objetivos

- mapa;
- rota;
- velocidade.

---

# FASE 4 — APIs

## Objetivos

- clima;
- qualidade do ar.

---

# FASE 5 — Sistema Inteligente

## Objetivos

- score;
- alertas;
- insights.

---

# FASE 6 — Dashboard

## Objetivos

- gráficos;
- histórico;
- estatísticas.

---

# FASE 7 — Refinamento

## Objetivos

- animações;
- performance;
- UX.

---

# 23. INSTRUÇÕES PARA O CODEX

# Objetivo do Codex

O Codex deverá:

- gerar componentes reutilizáveis;
- estruturar telas;
- integrar sensores;
- consumir APIs;
- criar hooks;
- implementar lógica de monitoramento;
- otimizar código;
- manter arquitetura organizada.

---

# Diretrizes obrigatórias

## Código limpo

- componentes pequenos;
- responsabilidade única;
- funções reutilizáveis.

---

## Organização

- separar lógica de UI;
- separar serviços;
- separar hooks.

---

## Performance

- evitar re-renderizações;
- limpar listeners;
- controlar frequência de atualização.

---

## Estilo

- design moderno;
- animações suaves;
- visual premium.

---

# 24. MVP MÍNIMO

# Funcionalidades obrigatórias

- iniciar corrida;
- monitorar passos;
- GPS;
- clima;
- qualidade do ar;
- histórico;
- detecção simples de impacto.

---

# 25. FUNCIONALIDADES MB

# Funcionalidades avançadas

- score inteligente;
- alertas em tempo real;
- sistema de risco;
- gráficos dinâmicos;
- insights automáticos.

---

# 26. RESULTADO ESPERADO

O aplicativo final deverá:

- funcionar em tempo real;
- integrar sensores corretamente;
- consumir APIs públicas;
- possuir interface moderna;
- apresentar boa performance;
- demonstrar domínio técnico em React Native + Expo.

