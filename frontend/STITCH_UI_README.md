# HousePredict AI - Frontend UI

This frontend has been built based on the **HousePredict AI Real Estate Dashboard** from Google Stitch project (ID: 4773346744230374888).

## 📁 Project Structure

### Components (`src/components/`)
- **Navbar.jsx** - Navigation bar with responsive menu, links to all pages
- **HeroSection.jsx** - Hero section with mission statement and key metrics
- **WorkflowSection.jsx** - Displays the predictive pipeline workflow in 4 steps

### Pages (`src/pages/`)
- **HomePage.jsx** - Landing page with hero section and workflow
- **PredictPage.jsx** - Interactive form to predict house prices
- **PerformancePage.jsx** - Model performance metrics and analytics
- **AboutPage.jsx** - About company, team, and technology
- **ContactPage.jsx** - Contact form and company information

### Services (`src/services/`)
- **api.js** - Axios client for backend API integration

## 🎨 Design System

### Color Scheme (Tailwind CSS)
- **Primary**: #3D5A7D (Professional Blue)
- **Secondary**: #FF6B6B (Accent Red)
- **Surface**: #FFFFFF (White backgrounds)
- **On-Surface**: #1A1A1A (Dark text)

### Typography
- Font Family: Inter/System-UI
- Used Tailwind CSS for responsive design

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)

## 🚀 Features

### Navigation
- Fully responsive navbar with mobile menu
- React Router integration for smooth page transitions
- Active links support

### Home Page
- Hero section with mission brief
- Key metrics display (99.2% accuracy, 50k+ records analyzed)
- Feature highlights cards (Data-Driven, Real-Time, Secure)

### Predict Page
- Property details input form (Square feet, Bedrooms, Bathrooms, Year Built, Location)
- Real-time price prediction display
- Confidence interval and price range
- Form validation

### Performance Page
- Model accuracy metrics
- Feature importance visualization
- Training data information
- Model architecture details

### About Page
- Company mission statement
- Technology stack overview
- Team member showcase

### Contact Page
- Contact information (address, email, phone, hours)
- Contact form with validation
- Success message feedback

## 📦 Dependencies

```json
{
  "react": "^19.2.6",
  "react-dom": "^19.2.6",
  "react-router-dom": "^7.15.1",
  "tailwindcss": "^4.3.0",
  "axios": "^1.16.1",
  "framer-motion": "^12.40.0",
  "recharts": "^3.8.1",
  "react-icons": "^5.6.0"
}
```

## 🔧 Setup & Running

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 📝 Environment Variables

Create a `.env` file in the frontend folder:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🔌 Backend Integration

The frontend is configured to communicate with the backend Flask API at `http://localhost:5000/api`. 

### API Endpoints Used:
- `POST /api/predict` - Get house price predictions
- `GET /api/performance` - Fetch model performance metrics
- `POST /api/contact` - Submit contact form

## 🎯 Next Steps

1. **Update Navigation Links**: Change the navbar links to proper routes
2. **Connect Backend**: Ensure the Flask backend is running and accessible
3. **Add Authentication**: Implement sign-in functionality
4. **Add Charts**: Use recharts to visualize performance data
5. **Add Animations**: Use framer-motion for page transitions
6. **Error Handling**: Implement proper error boundaries and handling
7. **Loading States**: Add loading skeletons and spinners

## 📄 File Organization

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   └── WorkflowSection.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── PredictPage.jsx
│   │   ├── PerformancePage.jsx
│   │   ├── AboutPage.jsx
│   │   └── ContactPage.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 🔐 Security Notes

- Never commit sensitive API keys or credentials
- Use environment variables for API URLs
- Implement CORS properly on the backend
- Validate all user inputs on the backend

## 💡 Customization

### Change Color Scheme
Edit `tailwind.config.js` in the `theme.extend.colors` section.

### Add New Pages
1. Create a new file in `src/pages/`
2. Add a route in `App.jsx`
3. Add navigation link in `Navbar.jsx`

### Modify Layout
All pages use reusable components. Edit the component files in `src/components/` to adjust styling.

## 📞 Support

For issues or questions, check the respective page implementation or backend API documentation.

---

**Built with React + Vite + Tailwind CSS**
