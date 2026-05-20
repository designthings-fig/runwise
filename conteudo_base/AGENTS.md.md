

## VISÃO GERAL

RunWise é um aplicativo mobile inteligente de corrida e segurança desenvolvido com React Native + Expo.

O objetivo do projeto é criar uma experiência premium de monitoramento de corrida utilizando:
- sensores do dispositivo;
- GPS;
- APIs públicas;
- análise ambiental;
- sistema inteligente de segurança.

O aplicativo deve parecer um produto real e moderno do mercado fitness.

---

# STACK PRINCIPAL

## Front-end
- React Native
- Expo
- JavaScript

## Navegação
- React Navigation

## Sensores
- Expo Sensors

## Localização
- Expo Location

## Mapas
- React Native Maps

## Requisições
- Axios

---

# OBJETIVOS DO PROJETO

O aplicativo deve:
- monitorar corridas;
- utilizar sensores em tempo real;
- consumir APIs públicas;
- manter boa performance;
- possuir arquitetura escalável;
- possuir interface premium.

---

# REGRAS PRINCIPAIS

## ARQUITETURA

- Nunca misturar lógica com UI
- Toda lógica complexa deve ir para hooks
- Toda integração externa deve ir para services
- Componentes devem possuir responsabilidade única
- Separar claramente:
  - UI
  - lógica
  - estado
  - APIs
  - sensores

---

# ESTRUTURA DE PASTAS

```bash
src/
 ├── assets/
 ├── components/
 ├── screens/
 ├── hooks/
 ├── services/
 ├── context/
 ├── routes/
 ├── styles/
 ├── utils/
 └── constants/