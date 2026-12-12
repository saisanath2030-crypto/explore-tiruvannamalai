import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import Destinations from '@/pages/Destinations';
import DestinationDetail from '@/pages/DestinationDetail';
import ExploreMap from '@/pages/ExploreMap';
import TripPlannerComingSoon from '@/pages/TripPlannerComingSoon';
import HotelsFood from '@/pages/HotelsFood';
import FoodRestaurants from '@/pages/FoodRestaurants';
import RestaurantDetail from '@/pages/RestaurantDetail';
import PropertyDetail from '@/pages/PropertyDetail';
import TravelGuide from '@/pages/TravelGuide';
import Events from '@/pages/Events';
import Gallery from '@/pages/Gallery';
import About from '@/pages/About';
import NotFound from '@/pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/destinations/:slug" element={<DestinationDetail />} />
          <Route path="/explore-map" element={<ExploreMap />} />
          <Route path="/trip-planner" element={<TripPlannerComingSoon />} />
          <Route path="/hotels-food" element={<HotelsFood />} />
          <Route path="/food-restaurants" element={<FoodRestaurants />} />
          <Route path="/food-restaurants/:slug" element={<RestaurantDetail />} />
          <Route path="/hotels-food/:slug" element={<PropertyDetail />} />
          <Route path="/travel-guide" element={<TravelGuide />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about-us" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
