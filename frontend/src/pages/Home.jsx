import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/slices/productSlice";
import ProductCard from "../components/ProductCard";
import Linebar from "../components/Linebar";
import Blog from "../components/Blog";

// BusinessModal component moved OUTSIDE of Home component
const BusinessModal = ({ business, onClose }) => {
  if (!business) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-gray-900">{business.title}</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
          </div>
          <img src={business.image} alt={business.title} className="w-full h-64 object-cover rounded-lg mb-4" />
          <p className="text-gray-600 mb-4">{business.details}</p>
          <div className="grid grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{business.stats.clients}</div>
              <div className="text-sm text-gray-600">Clients</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{business.stats.growth}</div>
              <div className="text-sm text-gray-600">Growth</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{business.stats.countries}</div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
          </div>
          <div className="flex justify-end">
            <button onClick={onClose} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.products);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedBusiness, setSelectedBusiness] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const featuredProducts = items.slice(0, 4);

  const businessSlides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&auto=format&fit=crop",
      title: "Corporate Solutions",
      description: "Innovative business strategies for modern enterprises",
      stats: { clients: "500+", growth: "156%", countries: "25" },
      details: "We help businesses scale with data-driven insights and cutting-edge technology."
    },
    {
      id: 2,
      image: "https://plus.unsplash.com/premium_photo-1661764256397-af154e87b1b3?w=1200&auto=format&fit=crop",
      title: "Global Expansion",
      description: "Taking your business to international markets",
      stats: { clients: "200+", growth: "89%", countries: "40" },
      details: "Expert guidance for cross-border operations, compliance, and cultural integration."
    },
    {
      id: 3,
      image: "https://plus.unsplash.com/premium_photo-1661277816311-28cced31f998?w=1200&auto=format&fit=crop",
      title: "Digital Transformation",
      description: "Embrace the future with AI-powered solutions",
      stats: { clients: "350+", growth: "210%", countries: "18" },
      details: "From legacy systems to cloud-native architectures, we drive digital excellence."
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200&auto=format&fit=crop",
      title: "Sustainable Business",
      description: "Eco-friendly practices for long-term success",
      stats: { clients: "150+", growth: "67%", countries: "12" },
      details: "Carbon-neutral operations, waste reduction, and green supply chain management."
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&auto=format&fit=crop",
      title: "Innovation Hub",
      description: "Where ideas become industry-leading products",
      stats: { clients: "425+", growth: "178%", countries: "32" },
      details: "R&D partnerships, prototyping labs, and venture capital connections."
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % businessSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + businessSlides.length) % businessSlides.length);
  };

  const navigate=useNavigate()

  return (
    <> 
    <div>
      {/* Linebar */}
    

      {/* Hero Section with Slider */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url(${businessSlides[currentSlide].image})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        <div className="relative h-full flex items-center justify-center text-center text-white px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fadeIn">
              {businessSlides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl mb-6 animate-slideUp">
              {businessSlides[currentSlide].description}
            </p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => setSelectedBusiness(businessSlides[currentSlide])}
                className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Learn More
              </button>
              <Link to="/products" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                Shop Now
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition z-10"
        >
          ❮
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75 transition z-10"
        >
          ❯
        </button>

        {/* Dots Navigation */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          {businessSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition ${
                currentSlide === index ? 'bg-blue-600 scale-125' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Statistics Bar */}
      <section className="bg-gray-900 text-white py-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">2,500+</div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">98%</div>
              <div className="text-gray-400">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">24/7</div>
              <div className="text-gray-400">Support Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">50+</div>
              <div className="text-gray-400">Expert Team</div>
            </div>
          </div>
        </div>
      </section>


        <Linebar />

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
<div className="flex justify-center my-1">
  <button
    onClick={() => navigate("/products")}
    className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
  >
    All Product
  </button>



</div>
      {/* Business Modal */}
      <BusinessModal business={selectedBusiness} onClose={() => setSelectedBusiness(null)} />
    </div>

<Blog/> 

    </>
  );
}