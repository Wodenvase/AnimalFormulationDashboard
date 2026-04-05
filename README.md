# 🐔 Animal Feed Formulation Dashboard

A comprehensive, professional-grade web application for livestock and aquaculture nutrition management. Design optimal feed formulations, track ingredient prices, calculate production economics, and access a complete nutrient reference database—all in one powerful platform.

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

### 📊 **Core Modules**

#### 1. **🧪 Nutrition Calculator**
- 3-step wizard for creating optimized feed formulations
- Support for 10 different species (Broiler, Layer, Turkey, Swine, Cattle, Sheep, Tilapia, Salmon, Shrimp)
- Dynamic life stage selection based on species
- NRC requirement-based nutrient input
- Real-time nutritional scoring (0-100)
- 7-level nutrient status classification
- Visual KPI dashboard with metrics

#### 2. **📋 Formulation Manager**
- Search and filter formulations by name and species
- Beautiful card-based grid layout
- Quick statistics (score, ingredients, cost, timestamp)
- One-click delete functionality
- Direct links to detailed formulation views
- Empty state with helpful prompts

#### 3. **💰 Commodity Price Tracker**
- Record ingredient prices with market classification
- Real-time 7-day trend analysis with 📈/📉 indicators
- Price alert system with active status tracking
- Historical price tracking
- Multi-market support (Local, Regional, National, International)
- Absolute and percentage change calculations

#### 4. **🌾 Ingredient Composer**
- Interactive feed mix builder
- Select and blend 55+ feed ingredients
- Define inclusion percentages (0-100%)
- Real-time nutrient profile calculation
- Visual blend validation (color-coded)
- Nutrient compliance indicators
- Save custom blends as formulations

#### 5. **⚖️ Compare Formulations**
- Side-by-side comparison of up to 3 formulations
- Click-to-select interface with visual feedback
- Nutrient comparison table
- Color-coded compliance status
- Comprehensive metrics display
- Quick removal from comparison

#### 6. **🐠 Aquaculture Economics Calculator**
- Support for 3 aquatic species (Tilapia, Salmon, Shrimp)
- Feed Conversion Ratio (FCR) calculation
- Production economics analysis:
  - Total feed required (MT)
  - Cost per kg fish
  - Estimated revenue
  - Profit/Loss calculation
  - Profit margin percentage
- Species-specific water quality parameters
- Real-time calculations

#### 7. **📊 Analytics & Reports Dashboard**
- 4 key performance indicators (KPIs)
- Score distribution visualization
- Species distribution charts
- Recent formulations and price entries
- Comprehensive insights on formulation quality
- Market tracking statistics

#### 8. **📚 Reference Database**
- 60+ nutrients with complete metadata
- Organized in 5 categories:
  - 💊 Vitamins (fat-soluble & water-soluble)
  - ⛏️ Minerals
  - 🧬 Amino Acids
  - 🧴 Fatty Acids
  - ⚡ Energy
- Advanced search by name or chemical symbol
- Category filtering
- Expandable nutrient details:
  - Function and role descriptions
  - Deficiency symptoms
  - Toxicity symptoms
  - Technical specifications (CAS Number, Solubility, Toxicity Threshold)

#### 9. **⚙️ Settings & Configuration**
- Currency selection (USD, EUR, INR, GBP, BRL, AUD)
- Units system customization (metric/imperial)
- Theme control (light/dark/system)
- Decimal precision settings
- Tracked ingredients management

#### 10. **🏠 Dashboard Home**
- Real-time KPI cards
- Recent formulations overview
- Quick action buttons
- Live store integration

---

## 🗂️ Data Layer

### **Comprehensive Nutrient Database**
- **60+ Nutrients** with complete metadata:
  - Chemical symbols and CAS numbers
  - Solubility classification
  - Toxicity thresholds
  - Function descriptions
  - Deficiency and toxicity symptoms

### **NRC Requirements**
- **120+ Requirements** for:
  - 10 animal species
  - Multiple life stages
  - Min/optimal/max values
  - Species-specific notes

### **Feed Ingredients**
- **55+ Ingredients** with:
  - Complete nutrient profiles
  - Energy content (kcal/kg)
  - Dry matter percentage
  - Common usage descriptions

### **Nutrient Interactions**
- **30+ Interactions**:
  - Synergistic pairs
  - Antagonistic relationships
  - Severity classification
  - Species-specific notes

### **Aquaculture Water Quality**
- Tilapia, Salmon, and Shrimp parameters
- Optimal and critical ranges
- pH, temperature, dissolved oxygen, etc.

---

## 🛠️ Technical Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend Framework** | React | 18.3.1 |
| **Language** | TypeScript | 5.6.2 |
| **State Management** | Zustand | 4.5.0 |
| **Build Tool** | Vite | 5.4.21 |
| **Styling** | Tailwind CSS | 3.4.0 |
| **Routing** | React Router | 6.4.0 |
| **Icons** | Lucide React | 0.408.0 |
| **Date Handling** | date-fns | 3.3.1 |
| **Linting** | ESLint | Latest |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Wodenvase/AnimalFormulationDashboard.git
cd AnimalFormulationDashboard
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open in browser**
```
http://localhost:5173/
```

### Build for Production
```bash
npm run build
# or
yarn build
```

### Preview Production Build
```bash
npm run preview
# or
yarn preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   └── layout/
│       └── Sidebar.tsx           # Main navigation sidebar
├── pages/
│   ├── Dashboard.tsx              # Home dashboard
│   ├── Calculator.tsx             # Nutrition calculator
│   ├── Formulations.tsx           # Formulation manager
│   ├── FormulationDetail.tsx      # Individual formulation view
│   ├── Compare.tsx                # Formulation comparison
│   ├── Composer.tsx               # Ingredient composer
│   ├── Prices.tsx                 # Price tracker
│   ├── Aquaculture.tsx            # Aquaculture calculator
│   ├── Analytics.tsx              # Analytics dashboard
│   ├── Reference.tsx              # Nutrient reference database
│   └── Settings.tsx               # User settings
├── store/
│   ├── useFormulationStore.ts     # Formulation state management
│   ├── usePriceStore.ts           # Price history state
│   ├── useAlertStore.ts           # Price alert state
│   └── useSettingsStore.ts        # User settings state
├── lib/
│   ├── calculator.ts              # Nutrient status & scoring
│   ├── composer.ts                # Ingredient blending logic
│   ├── prices.ts                  # Price analytics
│   ├── aqua.ts                    # Aquaculture calculations
│   ├── interactions.ts            # Nutrient interactions
│   └── export.ts                  # Data export utilities
├── data/
│   ├── nutrients.ts               # 60+ nutrient database
│   ├── nrc-requirements.ts        # 120+ NRC requirements
│   ├── ingredients.ts             # 55+ feed ingredients
│   ├── interactions.ts            # Nutrient interactions
│   └── aqua-water-params.ts       # Water quality parameters
├── types/
│   └── index.ts                   # TypeScript type definitions
├── App.tsx                        # Main app component
├── main.tsx                       # React entry point
└── index.css                      # Global styles
```

---

## 🔑 Key Functionalities

### **Calculator Workflow**
1. Select animal species and life stage
2. Input animal parameters (weight, feed intake, batch size)
3. Define nutrient levels based on NRC requirements
4. View real-time nutritional scoring and status
5. Save formulation to library

### **Price Tracking Workflow**
1. Add ingredient prices with market classification
2. View 7-day price trends and changes
3. Set price alerts for threshold notifications
4. Access historical price data
5. Analyze market movements in analytics

### **Formulation Composition Workflow**
1. Select species and stage
2. Choose feed ingredients from database
3. Set inclusion percentages
4. View real-time nutrient profile
5. Save custom blend

### **Production Economics (Aquaculture)**
1. Input production parameters
2. Calculate Feed Conversion Ratio (FCR)
3. View production costs and economics
4. Evaluate profitability scenarios
5. Reference optimal water quality parameters

### **Comparative Analysis**
1. Create multiple formulations
2. Select up to 3 for comparison
3. View side-by-side nutrient profiles
4. Identify compliance gaps
5. Make informed optimization decisions

---

## 💾 State Management

### **Zustand Stores**

#### **Formulation Store** (`useFormulationStore`)
- CRUD operations for formulations
- Formulation duplication
- Local persistence

#### **Price Store** (`usePriceStore`)
- Price history tracking
- Price data retrieval
- Multi-ingredient support

#### **Alert Store** (`useAlertStore`)
- Price alert creation and management
- Active alert filtering
- Alert persistence

#### **Settings Store** (`useSettingsStore`)
- User preferences (currency, units, theme)
- Settings persistence
- Real-time setting updates

All stores use localStorage for persistence across sessions.

---

## 🧮 Calculations & Algorithms

### **Nutritional Scoring** (0-100 scale)
- OPTIMAL: 100 points
- LOW: 75 points
- SLIGHTLY_EXCESS: 70 points
- DEFICIENT: 40 points
- EXCESS: 30 points
- SEVERELY_DEFICIENT: 10 points
- TOXIC: 0 points

### **Nutrient Status Classification** (7-level)
1. SEVERELY_DEFICIENT
2. DEFICIENT
3. LOW
4. OPTIMAL
5. SLIGHTLY_EXCESS
6. EXCESS
7. TOXIC

### **FCR Calculation** (Aquaculture)
```
FCR = Total Feed (g) / Weight Gain (g)
Ideal range: 1.5-2.0 for most species
```

### **Price Analytics**
- Absolute change: Current - Previous
- Percentage change: (Absolute / Previous) × 100
- 7-day trend analysis

---

## 🎨 UI/UX Features

### **Dark Mode Support**
- Full dark/light theme toggle
- Persistent theme selection
- System preference detection

### **Responsive Design**
- Mobile-first approach
- Tablet optimization
- Desktop full-width support
- Touch-friendly interface

### **Visual Components**
- KPI cards with gradient backgrounds
- Progress bars and indicators
- Color-coded status badges
- Interactive charts and graphs
- Expandable/collapsible sections
- Loading and empty states

### **Navigation**
- Collapsible sidebar
- Active route highlighting
- Breadcrumb support
- Quick access buttons

---

## 🧪 Testing

The application has been built and tested with:
- ✅ TypeScript strict mode (0 errors)
- ✅ Production build verification
- ✅ Hot module replacement (HMR)
- ✅ Cross-browser compatibility

---

## 📦 Build Output

```
Production Build:
├── Size: 327.25 kB (main)
├── Gzipped: 87.41 kB
├── Modules: 1810 transformed
├── CSS: 31.00 kB (gzipped: 5.30 kB)
└── Status: ✅ Ready for deployment
```

---

## 🔒 Data Privacy

- All data is stored locally in the browser (localStorage)
- No external API calls to third-party services
- No user tracking or analytics
- Complete data control by the user
- Export functionality for data backup

---

## 📝 Usage Examples

### Creating a Broiler Starter Formula
```
1. Go to Calculator
2. Select Species: Broiler
3. Select Stage: Starter (0-10d)
4. Enter Body Weight: 0.05 kg
5. Enter Daily Feed Intake: 5 g
6. Enter Batch Size: 1000
7. Input nutrient values based on NRC requirements
8. Review nutritional score and status
9. Save formulation
```

### Tracking Ingredient Prices
```
1. Go to Prices
2. Click "Add Price Entry"
3. Select Ingredient: Corn
4. Enter Price: ₹15,000/MT
5. Select Market: Local
6. View price trends and alerts
```

### Building a Custom Mix
```
1. Go to Composer
2. Select Species and Stage
3. Add Ingredients (corn, soybean, etc.)
4. Set inclusion percentages
5. Monitor nutrient profile in real-time
6. Save as new formulation
```

---

## 🚀 Future Enhancements

- [ ] API integration for real-time market data
- [ ] Multi-user authentication and cloud sync
- [ ] Advanced export formats (Excel, Word, PDF)
- [ ] Mobile native applications (iOS/Android)
- [ ] Machine learning for formula optimization
- [ ] Video tutorials and guided tours
- [ ] Multi-language support
- [ ] Integration with livestock management systems

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Dipanta Bhattacharyya**
- GitHub: [@Wodenvase](https://github.com/Wodenvase)
- Email: dipantabhattacharyya@example.com

---

## 🙏 Acknowledgments

- Built with React, TypeScript, and Tailwind CSS
- Icons from Lucide React
- State management with Zustand
- Comprehensive nutritional data from NRC standards
- Feed industry best practices

---

## 📞 Support & Issues

For issues, questions, or suggestions:
1. Open a GitHub Issue
2. Provide detailed description and steps to reproduce
3. Include browser and OS information
4. Attach screenshots if applicable

---

## 📊 Project Statistics

- **Total Nutrients**: 60+
- **NRC Requirements**: 120+
- **Feed Ingredients**: 55+
- **Nutrient Interactions**: 30+
- **Supported Species**: 10
- **Lines of Code**: 5,000+
- **Components**: 15+
- **Routes**: 11
- **Data Points**: 1,000+

---

## 🎯 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

---

**Happy Formulating! 🐔🐷🐟**

Visit [Animal Formulation Dashboard](https://github.com/Wodenvase/AnimalFormulationDashboard) on GitHub.
