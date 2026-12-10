# Sterling Aero

A mobile app prototype for booking premium aviation and ground transport,
with separate passenger and driver experiences.
Built with Expo, React Native and TypeScript.

> **Status:** front-end prototype. All screens and navigation flows are built
> and run in the app; there is no backend yet, so data is mocked and
> verification steps are simulated.

![Screenshot](assets/images/screenshot.png)

## Screens and flows

**Passenger**
- Registration and one-time-code verification screen
- Passenger home
- Flight booking
- Live ride tracking screen

**Driver**
- Registration
- Pending-approval screen
- Driver home

**Not built yet:** backend and database, real SMS verification, payments,
real-time location and dispatch.

## Tech stack
- Expo and React Native
- TypeScript
- Expo Router (file-based routing)
- [other libraries from package.json]

## Getting started
1. `npm install`
2. `npx expo start`
3. Open in Expo Go, an Android emulator or an iOS simulator

## Project structure
- `app/`: screens and routes
- `components/`: reusable UI components
- `hooks/`: custom hooks
- `constants/`: theme and shared config

## About
Part of Sterling Aero Solutions, an early-stage aviation and ground
transport startup. Built by [DOLAPO].
