import React, { createContext, useContext, useState } from 'react';

const TripContext = createContext();

// Sample destination images for presets
export const SAMPLE_DESTINATION_IMAGES = [
  {
    name: "Kyoto, Japan",
    url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80",
    category: "Cultural"
  },
  {
    name: "Santorini, Greece",
    url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80",
    category: "Romantic"
  },
  {
    name: "Amalfi Coast, Italy",
    url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80",
    category: "Romantic"
  },
  {
    name: "Swiss Alps, Switzerland",
    url: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80",
    category: "Adventure"
  },
  {
    name: "Bali, Indonesia",
    url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
    category: "Beach"
  },
  {
    name: "Banff, Canada",
    url: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1000&q=80",
    category: "Nature"
  },
  {
    name: "Paris, France",
    url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
    category: "City Break"
  },
  {
    name: "Reykjavik, Iceland",
    url: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1000&q=80",
    category: "Adventure"
  }
];

// Static sample trip data for frontend-only demonstration
export const STATIC_TRIPS = [
  {
    id: "trip-1",
    title: "Cherry Blossoms & Ancient Shrines",
    destination: "Kyoto, Japan",
    category: "Cultural",
    startDate: "2026-04-05",
    endDate: "2026-04-15",
    budget: 3400,
    travelers: 2,
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80",
    notes: "Visit Fushimi Inari Taisha early morning. Experience traditional tea ceremony in Gion and rent kimonos.",
    highlights: ["Fushimi Inari Shrine", "Arashiyama Bamboo Grove", "Gion Tea House", "Kinkaku-ji Golden Pavilion"]
  },
  {
    id: "trip-2",
    title: "Aegean Sunset & White Cliff Villas",
    destination: "Santorini, Greece",
    category: "Romantic",
    startDate: "2026-06-12",
    endDate: "2026-06-20",
    budget: 4200,
    travelers: 2,
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80",
    notes: "Sunset catamaran cruise around the Caldera. Hike from Fira to Oia along the caldera trail.",
    highlights: ["Oia Sunset Viewpoint", "Red Beach", "Catamaran Caldera Cruise", "Akrotiri Ruins"]
  },
  {
    id: "trip-3",
    title: "Alpine Hikes & Glacier Wonders",
    destination: "Swiss Alps, Switzerland",
    category: "Adventure",
    startDate: "2026-07-10",
    endDate: "2026-07-18",
    budget: 3800,
    travelers: 4,
    status: "Planning",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80",
    notes: "Get Swiss Travel Pass. Take Jungfraujoch cogwheel train to the Top of Europe. Stay in Grindelwald.",
    highlights: ["Jungfraujoch Sphinx", "First Cliff Walk", "Lake Oeschinen", "Zermatt Matterhorn"]
  },
  {
    id: "trip-4",
    title: "Tropical Paradise & Sacred Waterfalls",
    destination: "Bali, Indonesia",
    category: "Beach",
    startDate: "2025-11-01",
    endDate: "2025-11-12",
    budget: 2100,
    travelers: 3,
    status: "Completed",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
    notes: "Tegalalang Rice Terraces sunrise hike. Yoga retreat in Ubud and beach club sunset in Canggu.",
    highlights: ["Ubud Monkey Forest", "Tirta Empul Temple", "Nusa Penida Day Trip", "Canggu Sunset"]
  },
  {
    id: "trip-5",
    title: "Rocky Mountain Turquoise Lakes",
    destination: "Banff, Canada",
    category: "Nature",
    startDate: "2025-08-14",
    endDate: "2025-08-22",
    budget: 2950,
    travelers: 2,
    status: "Completed",
    image: "https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1000&q=80",
    notes: "Canoe on Lake Louise at 7 AM. Drive Icefields Parkway and watch for grizzly bears.",
    highlights: ["Lake Moraine Sunrise", "Lake Louise Canoe", "Icefields Parkway", "Peyto Lake Lookout"]
  },
  {
    id: "trip-6",
    title: "Art, Croissants & Eiffel Lights",
    destination: "Paris, France",
    category: "City Break",
    startDate: "2026-09-02",
    endDate: "2026-09-08",
    budget: 3100,
    travelers: 2,
    status: "Planning",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
    notes: "Pre-book Louvre and Musee d'Orsay tickets. Seine river evening cruise.",
    highlights: ["Louvre Museum", "Montmartre & Sacré-Cœur", "Seine River Cruise", "Palace of Versailles"]
  }
];

export const TripProvider = ({ children }) => {
  // Static sample trip list (no database or localStorage)
  const trips = STATIC_TRIPS;

  // Lightweight demo notification banner state
  const [notification, setNotification] = useState(null);

  const showNotification = (message, severity = 'info') => {
    setNotification({ message, severity, key: Date.now() });
  };

  const closeNotification = () => {
    setNotification(null);
  };

  // UI Demo Actions (no database or localStorage mutations needed)
  const addTrip = (tripData) => {
    showNotification(`UI Demo: Trip to "${tripData.destination || 'destination'}" submitted!`, 'success');
    return STATIC_TRIPS[0];
  };

  const updateTrip = (id, updatedData) => {
    showNotification('UI Demo: Trip details updated successfully!', 'info');
  };

  const deleteTrip = (id) => {
    showNotification('UI Demo: Trip deletion simulated.', 'warning');
  };

  const getTrip = (id) => {
    return trips.find(t => t.id === id) || trips[0];
  };

  const resetDefaultTrips = () => {
    showNotification('UI Demo: Sample trips ready for display!', 'info');
  };

  // Static travel statistics for dashboard
  const stats = {
    totalTrips: trips.length,
    upcomingTrips: trips.filter(t => t.status === 'Upcoming').length,
    completedTrips: trips.filter(t => t.status === 'Completed').length,
    planningTrips: trips.filter(t => t.status === 'Planning').length,
    totalBudget: trips.reduce((acc, curr) => acc + (Number(curr.budget) || 0), 0),
    totalTravelers: trips.reduce((acc, curr) => acc + (Number(curr.travelers) || 1), 0),
    uniqueDestinations: new Set(trips.map(t => t.destination)).size
  };

  return (
    <TripContext.Provider value={{
      trips,
      stats,
      addTrip,
      updateTrip,
      deleteTrip,
      getTrip,
      resetDefaultTrips,
      notification,
      closeNotification,
      showNotification
    }}>
      {children}
    </TripContext.Provider>
  );
};

export const useTrips = () => {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrips must be used within a TripProvider');
  }
  return context;
};

export default TripContext;
