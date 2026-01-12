const API_BASE_URL = process.env.REACT_APP_API_URL;

// Faculty API
export const facultyAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/faculty`);
    if (!response.ok) throw new Error('Failed to fetch faculty');
    return response.json();
  },
  
  create: async (faculty) => {
    const response = await fetch(`${API_BASE_URL}/faculty`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(faculty),
    });
    if (!response.ok) throw new Error('Failed to create faculty');
    return response.json();
  },
  
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/faculty/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete faculty');
    return response.json();
  },
};

// Timetable API
export const timetableAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/timetable`);
    if (!response.ok) throw new Error('Failed to fetch timetable');
    return response.json();
  },
  
  create: async (entry) => {
    const response = await fetch(`${API_BASE_URL}/timetable`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(entry),
    });
    if (!response.ok) throw new Error('Failed to create timetable entry');
    return response.json();
  },
  
  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/timetable/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete timetable entry');
    return response.json();
  },
};

