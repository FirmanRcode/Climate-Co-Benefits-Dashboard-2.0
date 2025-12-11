# Climate Co-Benefits Dashboard 2.0 🌍

> A high-performance interactive dashboard visualizing the economic and health benefits of climate action (2025-2050).

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.0-cyan)

## 📖 Overview

This application migrates a Streamlit prototype to a production-grade Web App using **Next.js 15**. It features a cinematic introduction, interactive maps, and real-time data visualization to showcase the co-benefits of climate action strategies.

## ✨ Key Features

- **🎬 Cinematic Opening**: Immersive entry with Framer Motion animations.
- **🗺️ Interactive Time-Travel Map**: Explore co-benefit distribution across years (2025-2050) with a responsive slider.
- **📈 Motion Metrics**: Real-time aggregation of Total Benefits and Top Drivers with animated counters.
- **📊 Data Playground**: Switchable charts (Bar Race, Area Graph) for deep-dive analysis.
- **⚡ High Performance**: Optimized for large datasets using Client-side Web Workers and efficient CSV parsing.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn/UI (Glassmorphism)
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Visualization**: Recharts, React-Leaflet
- **Data Engine**: PapaParse (CSV)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/FirmanRcode/Climate-Co-Benefits-Dashboard-2.0.git
   cd Climate-Co-Benefits-Dashboard-2.0
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. **Data Setup**:
   - Place your dataset (e.g., `Level_3.csv`) in the `public/` directory.
   - *Note: Large CSV files are excluded from the repo. Please ensure you have the dataset locally.*

4. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
├── app/                # Next.js App Router pages
├── components/         # React Components
│   ├── features/       # Complex Dashboard Features (Map, Charts)
│   └── ui/             # Reusable UI primitives (Shadcn)
├── hooks/              # Custom Hooks (useDataLoad)
├── lib/                # Utilities
├── public/             # Static Assets & Data (CSV)
├── store/              # Zustand State Store
└── types/              # TypeScript Interfaces
```

## ⚠️ Important Notes

- **CSV Data**: The application is optimized for Wide-Format CSVs. The default data file (`Level_3.csv`) matches this structure.
- **Map Visualization**: The map component uses React-Leaflet. To render specific region polygons (Choropleth), a GeoJSON file matching the `Small_Area_Code` in the CSV is required. Currently, it renders a placeholder visualization.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📄 License

This project is licensed under the MIT License.
