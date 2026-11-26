# EcoScan - AI-Powered Plastic Waste Detection Platform

A visually striking, modern web application for detecting and routing plastic waste on Indian highways. Built with Next.js 16, Tailwind CSS v4, and Leaflet maps.

## 🌿 Features

### **Home Page**
- Hero section with compelling headline and 3-step visual explainer
- Clean, premium civic-tech aesthetic (Linear/Notion-inspired)
- Impact statistics dashboard
- Strong call-to-action buttons

### **Upload Page** (`/upload`)
- Mobile-first photo upload with drag-and-drop
- Camera capture integration
- Auto-captured GPS location and timestamp
- Plastic type classification (Bottle, Bag, Film, Container, Other)
- Severity level selection (Low, Medium, High, Critical)
- Success animation on submission

### **Live Dashboard** (`/dashboard`)
- Full-width interactive map with Leaflet
- Color-coded severity pins (green/yellow/orange/red)
- Real-time report filtering by type, severity, and status
- Sidebar with selected report details
- Recent reports grid view
- Live API integration with mock data

### **Leaderboard** (`/leaderboard`)
- Ranked contributor cards with avatars
- Gold/Silver/Bronze badges for top contributors
- Plastic collection metrics (kg collected, reports filed)
- Certificate generation and download for top 3 contributors
- Beautiful gradient backgrounds per rank

## 🎨 Design System

**Color Palette:**
- Primary: Forest Green (#0f5238)
- Secondary: Teal (#0b9b7e)
- Accent: Warm Amber (#f59e0b)
- Background: Off-white (#f8f9f7)
- Text: Deep forest (#0f2818)

**Typography:**
- Headings: Geist (bold, confident)
- Body: Geist (clean sans-serif)
- Monospace: Geist Mono (for data)

**Components:**
- Rounded cards with soft shadows
- Smooth hover transitions
- Subtle micro-animations
- Mobile-first responsive design

## 📁 Project Structure

```
/app
  /upload          # Photo upload & report page
  /dashboard       # Interactive map & live reports
  /leaderboard     # Contributor rankings & certificates
  /api
    /report        # GET/POST endpoints for waste reports
    /clusters      # GET/PATCH endpoints for collection clusters
    /status        # GET endpoint for platform statistics
  page.tsx         # Landing page
  layout.tsx       # Root layout with branding
  globals.css      # Design tokens & Tailwind config

/components
  map.tsx          # Leaflet map component with custom markers

/public            # Static assets
```

## 🚀 Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4
- **Maps**: Leaflet & React-Leaflet
- **Icons**: Lucide React
- **UI Components**: shadcn/ui with Tailwind
- **Database**: Mock API routes (ready for real backend)

## 🔌 API Routes

### `/api/report` 
- `GET`: Fetch all plastic waste reports
- `POST`: Submit new report with photo, type, severity, GPS

### `/api/clusters`
- `GET`: Fetch collection clusters
- `PATCH`: Update cluster status (Pending/Dispatched/Resolved)

### `/api/status`
- `GET`: Platform statistics (total reports, plastic collected, etc.)

All routes include mock data for demonstration.

## 🎯 Key Features Built

✅ Premium, cohesive design matching Linear/Notion aesthetic  
✅ Mobile-first responsive layout  
✅ Smooth micro-animations on interactions  
✅ GPS location auto-capture  
✅ Photo preview with drag-and-drop  
✅ Interactive Leaflet map with color-coded severity  
✅ Real-time filtering system  
✅ Leaderboard with badges & certificates  
✅ Mock API endpoints with realistic data  
✅ Success animations on submissions  

## 🌍 Usage

1. **Visit home page** - See the compelling value proposition
2. **Report plastic** - Navigate to `/upload` to submit photos with GPS data
3. **View live map** - Check `/dashboard` to see all reports on an interactive map
4. **View rankings** - Visit `/leaderboard` to see top contributors and generate certificates

## 🔄 Next Steps for Production

- Connect to real database (Neon/Supabase recommended)
- Integrate ML model for plastic type detection
- Add user authentication
- Implement collection routing algorithm
- Add admin dashboard for department staff
- Set up image storage with Vercel Blob
- Deploy to Vercel

## 📝 Notes

- All map data uses realistic Indian highway coordinates
- Mock data includes 8 sample reports across major highways
- GPS coordinates auto-populate with realistic values if not provided
- Certificates are generated client-side for top 3 contributors
- All styling uses Tailwind design tokens for easy theming

---

Built with ♻️ for a cleaner tomorrow.
