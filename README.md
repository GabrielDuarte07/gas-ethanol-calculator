# Calculator Gas

A simple React + TypeScript app that helps you decide whether ethanol or gas is the better choice based on current prices per liter.

## Features

- Compare ethanol and gas prices with the classic rule of thumb:
  - Buy ethanol when ethanol price / gas price is 0.7 or lower.
  - Otherwise, choose gas.
- Clean, responsive form interface for entering fuel prices.
- Real-time formatted currency display in the result card.
- Loading feedback with a visual spinner while the calculation runs.
- Built with Vite, React, Tailwind CSS, and TypeScript for a modern development experience.

## How It Works

1. Enter the ethanol price per liter.
2. Enter the gas price per liter.
3. Click "Calculate".
4. The app evaluates the ratio and shows the recommended fuel option.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- react-spinners

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Project Goal

This project was created to make fuel choice decisions quick and easy by turning a simple price comparison into a friendly web app.
