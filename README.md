# Sales Insight Dashboard

A comprehensive full-stack analytics dashboard that visualizes sales performance data by region, product, and date - built with modern web technologies.

## 🎯 Overview

The Sales Insight Dashboard provides real-time analytics and performance tracking for FMCG sales data, featuring interactive visualizations, dynamic filtering, and beautiful responsive design. Track total sales, regional performance, and product revenue distribution with intuitive charts and metrics.

## ✨ Features

### Dashboard Overview
- **Total Sales Metrics**: Real-time calculation of total revenue across all sales
- **Top Performing Region**: Automatically identifies and displays the highest-revenue region
- **Top Product**: Highlights the best-selling product by revenue
- **Interactive KPI Cards**: Clean, modern metric displays with icons and formatting

### Data Visualizations
- **Sales Trend Line Chart**: Daily sales progression over the last 30 days with smooth curves
- **Regional Performance Bar Chart**: Side-by-side comparison of revenue across North, South, East, and West regions
- **Product Distribution Donut Chart**: Proportional revenue breakdown by product category with percentages

### Advanced Filtering
- **Region Filter**: Dropdown to filter data by specific region (North, South, East, West) or view all
- **Date Range Filter**: Start and end date inputs for custom time period analysis
- **Combined Filters**: Apply multiple filters simultaneously for granular insights
- **Clear Filters**: One-click reset to restore default view

### UI/UX Features
- **Dark Mode Support**: Toggle between light and dark themes with persistent preference
- **Responsive Design**: Optimized layouts for desktop, tablet, and mobile devices
- **Loading States**: Skeleton screens during data fetching
- **Error Handling**: User-friendly error messages with retry options
- **Empty States**: Contextual messaging when no data matches filters

## 🛠 Tech Stack

### Frontend
- **React** - Component-based UI framework
- **Chart.js** - Professional data visualization library
- **React-Chartjs-2** - React wrapper for Chart.js
- **Tailwind CSS** - Utility-first CSS framework
- **React Query** - Server state management and data fetching
- **Wouter** - Lightweight routing
- **TypeScript** - Type-safe development

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database (via Neon)
- **Drizzle ORM** - Type-safe database toolkit

### Development Tools
- **Vite** - Fast build tool and dev server
- **Faker.js** - Realistic dummy data generation
- **Drizzle Kit** - Database migrations
- **TypeScript** - Static type checking

## 📊 Data Model

### Sales Schema
```typescript
{
  id: string (UUID)
  date: string (YYYY-MM-DD)
  region: string (North | South | East | West)
  product: string (Product name)
  revenue: decimal (2 decimal places)
}
```

### Sample Data
- **Regions**: 4 (North, South, East, West)
- **Products**: 5 (Premium Widget, Standard Package, Deluxe Bundle, Starter Kit, Professional Suite)
- **Time Period**: Last 30 days
- **Total Records**: 328 sales transactions
- **Revenue Range**: $500 - $5,000 per transaction

## 🚀 Setup & Installation

### Prerequisites
- Node.js 20.x or higher
- npm or yarn package manager

### Local Development

1. **Clone the repository**
```bash
git clone <repository-url>
cd sales-insight-dashboard
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
The PostgreSQL database is automatically provisioned on Replit with the following variables:
- `DATABASE_URL`
- `PGHOST`
- `PGPORT`
- `PGDATABASE`
- `PGUSER`
- `PGPASSWORD`

4. **Push database schema**
```bash
npm run db:push
```

5. **Seed the database**
```bash
tsx server/seed.ts
```

6. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## 📁 Project Structure

```
sales-insight-dashboard/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── KPICard.tsx
│   │   │   ├── SalesTrendChart.tsx
│   │   │   ├── RegionalComparisonChart.tsx
│   │   │   ├── ProductDistributionChart.tsx
│   │   │   ├── FilterBar.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── pages/           # Page components
│   │   │   └── Dashboard.tsx
│   │   ├── lib/             # Utilities and configs
│   │   └── index.css        # Global styles
│   └── index.html
├── server/                   # Backend Express application
│   ├── db.ts                # Database connection
│   ├── storage.ts           # Data access layer
│   ├── routes.ts            # API endpoints
│   ├── seed.ts              # Data seeding script
│   └── index.ts             # Server entry point
├── shared/                  # Shared TypeScript types
│   └── schema.ts            # Drizzle schema & Zod validation
├── design_guidelines.md     # UI/UX design system
└── README.md
```

## 🔌 API Endpoints

### GET /api/sales
Fetch sales data with optional filtering

**Query Parameters:**
- `region` (optional): Filter by region (North, South, East, West)
- `startDate` (optional): Filter sales from this date (YYYY-MM-DD)
- `endDate` (optional): Filter sales until this date (YYYY-MM-DD)

**Example:**
```bash
GET /api/sales?region=North&startDate=2025-10-01&endDate=2025-10-26
```

**Response:**
```json
[
  {
    "id": "uuid",
    "date": "2025-10-26",
    "region": "North",
    "product": "Premium Widget",
    "revenue": "2450.75"
  }
]
```

### POST /api/sales
Create a new sales record

**Request Body:**
```json
{
  "date": "2025-10-26",
  "region": "North",
  "product": "Premium Widget",
  "revenue": 2450.75
}
```

**Response:**
```json
{
  "id": "uuid",
  "date": "2025-10-26",
  "region": "North",
  "product": "Premium Widget",
  "revenue": "2450.75"
}
```

## 🎨 Design System

The dashboard follows a professional data-first design approach inspired by Carbon Design and Linear:

- **Typography**: Inter (primary), JetBrains Mono (metrics)
- **Colors**: Professional blue palette with chart-specific colors
- **Spacing**: Consistent 6-8px grid system
- **Components**: Shadcn UI component library
- **Charts**: Subtle grid lines, smooth animations, accessible tooltips

See `design_guidelines.md` for complete design specifications.

## 🧪 Testing

The application includes comprehensive end-to-end tests covering:
- Dashboard loading and rendering
- KPI calculations and display
- Chart data visualization
- Filter functionality (region and date range)
- Theme switching
- Error and empty states

Run tests using Playwright-based testing suite (configured in the project).

## 📦 Deployment

### Replit Deployment (Recommended)
1. Click the "Deploy" button in Replit
2. The application will be automatically deployed with both frontend and backend
3. Access your live dashboard at the provided `.replit.app` URL

### Alternative Deployment Options

#### Vercel (Frontend)
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. Add environment variables for API endpoint

#### Render/Railway (Backend)
1. Create a new Web Service
2. Connect your repository
3. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Add PostgreSQL database addon
5. Set environment variables (DATABASE_URL, etc.)

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Design inspired by FieldAssist FA Analytics
- Chart.js for beautiful data visualizations
- Shadcn UI for accessible components
- Faker.js for realistic test data generation

## 📞 Support

For issues, questions, or suggestions:
- Create an issue in the repository
- Contact the development team

---


 
<img width="466" height="535" alt="image" src="https://github.com/user-attachments/assets/2c9af276-93b5-4fcb-95d8-658f6aaf85b2" />
**Built with ❤️ using modern web technologies**
"# SalesInsightDashboard"

