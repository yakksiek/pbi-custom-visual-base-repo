# Power BI KPI Card Visual

A custom Power BI visual displaying KPI metrics with trend charts and percentage changes from average.

## Features

- **Performance Indicators**: Color-coded percentage difference from average (green for above, red for below)
- **Localization**: Multi-language support (English, Polish, Ukrainian, Spanish)
- **Modern Stack**: Built with React, TypeScript, styled-components, and Recharts

## Prerequisites

- **Node.js**: v18.20.8 (or compatible LTS version)
- **Power BI Custom Visuals CLI**: v6.2.0

```bash
  npm install -g powerbi-visuals-tools@6.2.0
```

## Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd <repo-name>

# Install dependencies
npm install

# Start development server
pbiviz start

# Build for production
pbiviz package
```

## Usage

### Loading the Visual in Power BI

1. Open `US_Sales_Analysis.pbix` in Power BI Desktop
2. The custom KPI Card visual is already configured in the report

### Adding to Your Own Reports

1. Build the visual: `pbiviz package`
2. In Power BI Desktop, click the **"..."** in the Visualizations pane
3. Select **Import a visual from a file**
4. Choose the generated `.pbiviz` file from the `dist` folder
5. Add fields:
   - **Category**: Date/time field (e.g., Month)
   - **Quantity**: Numeric measure to display

## Tech Stack

- **React** 16.14.0 - UI framework
- **TypeScript** 5.5.4 - Type safety
- **styled-components** 5.3.11 - Component styling with theme support
- **Recharts** 2.2.0 - Chart library
- **Power BI Visuals API** 5.3.0 - Official localization and host integration
- **Power BI Visuals Tools** 6.2.0 - Build tooling

## Project Structure

```
├── src/
│   ├── visuals/         # React components
│   ├── services/        # Localization service
│   ├── theme/           # Styled-components theme
│   ├── constants/       # Localization keys
│   └── visual.ts        # Main visual entry point
├── stringResources/     # Localization files
├── style/              # LESS styles
├── capabilities.json   # Visual capabilities
└── pbiviz.json        # Visual configuration
```
