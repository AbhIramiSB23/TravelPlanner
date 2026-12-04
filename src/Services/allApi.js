
const BASE_URL = 'https://travelplannerbe-2.onrender.com';

export const getTrips = async () => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error('Failed to fetch trips');
  }

  return response.json();
};

export const getTripById = async (id) => {
  const response = await fetch(`https://travelplannerbe-2.onrender.com/trips/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch trip');
  }

  return response.json();
};

export const addTripApi = async (tripData) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(tripData),
  });

  if (!response.ok) {
    throw new Error('Failed to create trip');
  }

  return response.json();
};

export const updateTripApi = async (id, tripData) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(tripData),
  });

  if (!response.ok) {
    throw new Error('Failed to update trip');
  }

  return response.json();
};

export const deleteTripApi = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete trip');
  }

  return true;
};

