import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Slider from './components/Slider'
import Roadmap from './components/Roadmap'
import Category from './components/Category'
import WhyChooseUs from './components/WhyChooseUs'
import Projects from './components/Projects'
import AboutUs from './components/AboutUs'
import ContactUs from './components/ContactUs'
import FindDesign from './components/FindDesign'
import Categories from './pages/Categories'
import CategoryDetail from './pages/CategoryDetail'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import ScrollTop from './components/ScrollTop'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
        <ScrollTop/>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="*" element={<Layout />} />
      </Routes>
    </Router>
  )
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/category/:id" element={<CategoryDetail />} />
      </Routes>
      </main>
      <FAQ />
      <Footer />
    </div>
  )
}

function HomePage() {
  return (
    <>
      <Slider />
      <Roadmap />
      <Category />
      <WhyChooseUs />
      <Projects />
      <div id="about-us">
        <AboutUs />
      </div>
      {/* <div id="find-design">
        <FindDesign />
      </div> */}
      <div id="contact-us">
        <ContactUs />
      </div>
    </>
  )
}

export default App

