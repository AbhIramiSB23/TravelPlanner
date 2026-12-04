
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  getTrips,
  addTripApi,
  updateTripApi,
  deleteTripApi,
} from '../Services/allApi';



const TripContext = createContext();

export const TripProvider = ({ children }) => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTrips = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getTrips();
      setTrips(data);
    } catch (err) {
      setError(err.message || 'Failed to load trips');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrips();
  }, []);

  const addTrip = async (tripData) => {
  const newTrip = await addTripApi(tripData);

  setTrips((previousTrips) => [...previousTrips, newTrip]);

  return newTrip;
};

      

  const editTrip = async (id, tripData) => {
    try {
      const updatedTrip = await updateTripApi(id, {
        ...tripData,
        budget: Number(tripData.budget) || 0,
        travelers: Number(tripData.travelers) || 1,
      });

      setTrips((previousTrips) =>
        previousTrips.map((trip) =>
          String(trip.id) === String(id) ? updatedTrip : trip
        )
      );

      return updatedTrip;
    } catch (err) {
      console.error('Edit trip error:', err);
      throw err;
    }
  };

  const deleteTrip = async (id) => {
    try {
      await deleteTripApi(id);

      setTrips((previousTrips) =>
        previousTrips.filter(
          (trip) => String(trip.id) !== String(id)
        )
      );
    } catch (err) {
      console.error('Delete trip error:', err);
      throw err;
    }
  };

  const showNotification = (message) => {
    alert(message);
  };

  const stats = {
    total: trips.length,
    upcoming: trips.filter((trip) => trip.status === 'Upcoming').length,
    completed: trips.filter((trip) => trip.status === 'Completed').length,
    planning: trips.filter((trip) => trip.status === 'Planning').length,
  };

  return (
    <TripContext.Provider
   value={{
  trips,
  loading,
  error,
  stats,
  loadTrips,
  addTrip,
  editTrip,
  deleteTrip,
  showNotification,
}}
    >
      {children}
    </TripContext.Provider>
  );
};

export const useTrips = () => {
  const context = useContext(TripContext);

  if (!context) {
    throw new Error('useTrips must be used inside TripProvider');
  }

  return context;
};

export default TripContext;
