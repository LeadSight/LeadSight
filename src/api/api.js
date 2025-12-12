const BASE_URL = 'https://backend-production-8bac.up.railway.app';
const ML_URL = 'https://machine-learning-production-a7ab.up.railway.app';

async function fetchWithToken(url, token, options = {}) {
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });
}

async function login({ username, password }) {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    credentials: "include",
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    return { error: true, data: null, message: responseJson.message };
  }

  return { error: false, data: responseJson.data };
}

async function getUserLogged(token) {
  const response = await fetchWithToken(`${BASE_URL}/private/users/me`, token);
  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    return { error: true, data: null };
  }

  return { error: false, data: responseJson.data };
}

async function refreshTokenRequest() {
  const response = await fetch(`${BASE_URL}/auth/refresh`, {
    method: "PUT",
    credentials: "include",
  });
  const responseJson = await response.json();
  return responseJson.data?.accessToken;
}

async function logout() {
  const response = await fetch(`${BASE_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
  const responseJson = await response.json();
  
  if (responseJson.status !== 'success') {
    return { error: true, message: responseJson.message };
  }

  return { error: false };
}

async function verifyUsername({ username }) {
  const response = await fetch(`${BASE_URL}/auth/uname`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username }),
  });
  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    return { error: true, data: null, message: responseJson.message };
  }

  return { error: false, data: responseJson.data };
}

async function resetPassword({ username, password }) {
  const response = await fetch(`${BASE_URL}/auth/reset`, {
    method: "PUT",
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });
  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    return { error: true, message: responseJson.message };
  }

  return { error: false };
}

async function getCustomers(token,
  {
    page = 1,
    pageSize = 10,
    search = "",
    filters = {}
  } = {}
) {
  const params = new URLSearchParams();

  params.append("page", page);
  params.append("pageSize", pageSize);

  if (search && search.trim() !== "") {
    params.append("search", search.trim());
  }

  if (filters && Object.keys(filters).length > 0) {
    params.append("filters", JSON.stringify(filters));
  }

  const response = await fetchWithToken(
    `${BASE_URL}/private/customers?${params.toString()}`,
    token
  );

  const responseJson = await response.json();  

  if (responseJson.status !== "success") {
    console.error("API error:", responseJson);
    return {
      customers: [],
      totalPages: 1,
      totalItems: 0,
      page: 1
    };
  }

  return {
    customers: responseJson.data.customers,
    totalPages: responseJson.data.totalPages,
    totalItems: responseJson.data.totalItems,
    page: responseJson.data.page
  };
}

async function addCustomer(token, payload) {
  const response = await fetchWithToken(`${BASE_URL}/private/customers`, token, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    console.error('API error:', responseJson);
    return { 
      error: true, 
      message: responseJson.message || 'Failed to add customer',
      details: responseJson 
    };
  }

  return { error: false, data: responseJson.data };
}

async function getStatusColor(token, {key, value}) {
  const params = new URLSearchParams();

  params.append("key", key);
  params.append("value", value);

  const response = await fetchWithToken(
    `${BASE_URL}/private/customers/status?${params.toString()}`,
    token
  );

  const responseJson = await response.json();

  if (responseJson.status !== "success") {
    console.error("API error:", responseJson);
    return 'bg-green-500';
  }
  
  return responseJson.data.statusColor;
}

async function getDashboard(token) {
  const response = await fetchWithToken(`${BASE_URL}/private/dashboard`, token);
  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    console.error("API error:", responseJson);
    return [];
  }

  return responseJson.data.dashboard;
}

async function addNote(token, { title, body, createdAt, customerId, sales }) {
  const response = await fetchWithToken(`${BASE_URL}/private/notes`, token, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, body, createdAt, customerId, sales }),
  });

  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    return { error: true, message: responseJson.message };
  }

  return { error: false };
}

async function getNotes(token) {
  const response = await fetchWithToken(`${BASE_URL}/private/notes`, token);
  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    console.error('API error:', responseJson);
    return { error: true, notes: [] };
  }

  return { error: false, notes: responseJson.data.notes };
}

async function editNote(token, id, { title, body }) {
  const response = await fetchWithToken(`${BASE_URL}/private/notes/${id}`, token, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, body }),
  });

  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    return { error: true, message: responseJson.message };
  }

  return { error: false };
}

async function deleteNote(token, id) {
  const response = await fetchWithToken(`${BASE_URL}/private/notes/${id}`, token, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    return { error: true, message: responseJson.message };
  }

  return { error: false };
}

async function calculateProbability(customer) {
  try {
    const response = await fetch(`${ML_URL}/nasabah/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(customer),
    });

    const responseJson = await response.json();

    if (!response.ok) {
      return { 
        error: true, 
        message: responseJson.message || `ML API returned status ${response.status}`,
        details: responseJson 
      };
    }

    // Handle multiple response formats from ML API
    // Format 1: {status: 'success', data: {predicted: 0.85}}
    if (responseJson.status === 'success') {
      const predicted = responseJson.data?.predicted ?? responseJson.predicted ?? responseJson.data;
      return { error: false, predicted: predicted };
    }
    
    // Format 2: {message: 'Prediction successful', predicted: 0.85}
    if (responseJson.message && responseJson.message.toLowerCase().includes('success')) {
      const predicted = responseJson.data?.predicted ?? responseJson.predicted ?? responseJson.data;
      return { error: false, predicted: predicted };
    }

    // Format 3: Direct predicted value exists
    if (responseJson.data?.predicted !== undefined || responseJson.predicted !== undefined) {
      const predicted = responseJson.data?.predicted ?? responseJson.predicted;
      return { error: false, predicted: predicted };
    }

    return { 
      error: true, 
      message: responseJson.message || 'ML service returned unexpected format',
      details: responseJson 
    };
  } catch (err) {
    console.error('ML request failed:', err);
    return { 
      error: true, 
      message: err.message || 'Network error contacting ML service',
      details: err 
    };
  }
}

async function updateCustomerProbability(token, { id, probability }) {
  const response = await fetchWithToken(`${BASE_URL}/private/customers/probability/${id}`, token, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ probability }),
  });

  const responseJson = await response.json();

  if (responseJson.status !== 'success') {
    return { error: true, message: responseJson.message };
  }

  return { error: false };
}

// ✅ IMPROVED: Fungsi dengan retry mechanism dan better error handling
async function getCustomerInsight(token, customer, retryCount = 0) {
  const MAX_RETRIES = 2;
  const RETRY_DELAY = 1500; // 1.5 detik

  try {
    // Add timeout to prevent hanging requests
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

    const response = await fetchWithToken(`${BASE_URL}/private/prompt`, token, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache', // Prevent caching issues
      },
      body: JSON.stringify(customer),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    // Handle different error status codes
    if (!response.ok) {
      const errorText = await response.text();
      let errorData;
      
      try {
        errorData = JSON.parse(errorText);
      } catch {
        errorData = { message: errorText || `HTTP ${response.status}` };
      }

      console.error('API error response:', {
        status: response.status,
        statusText: response.statusText,
        data: errorData
      });

      // ✅ IMPROVED: Retry logic untuk error 500 dan 502
      if ((response.status === 500 || response.status === 502) && retryCount < MAX_RETRIES) {
        console.log(`Retrying request (attempt ${retryCount + 1}/${MAX_RETRIES})...`);
        
        // Wait before retry with exponential backoff
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY * (retryCount + 1)));
        
        return getCustomerInsight(token, customer, retryCount + 1);
      }

      return { 
        error: true, 
        message: errorData.message || `Server error (${response.status})`,
        statusCode: response.status,
        details: errorData,
        shouldRefresh: response.status === 500 // Flag untuk UI
      };
    }

    const responseJson = await response.json();

    if (responseJson.status !== 'success') {
      console.error('API error:', responseJson);
      return { 
        error: true, 
        message: responseJson.message || 'Failed to generate insight',
        details: responseJson 
      };
    }

    return { error: false, data: responseJson.data };

  } catch (err) {
    console.error('Request failed:', err);

    // Handle AbortError (timeout)
    if (err.name === 'AbortError') {
      return { 
        error: true, 
        message: 'Request timeout - server took too long to respond',
        shouldRetry: true 
      };
    }

    // ✅ IMPROVED: Retry untuk network errors
    if (retryCount < MAX_RETRIES && err.message.includes('fetch')) {
      console.log(`Network error, retrying (attempt ${retryCount + 1}/${MAX_RETRIES})...`);
      await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
      return getCustomerInsight(token, customer, retryCount + 1);
    }

    return { 
      error: true, 
      message: err.message || 'Network error occurred',
      details: err,
      shouldRetry: retryCount < MAX_RETRIES
    };
  }
}

export {
  login,
  getUserLogged,
  refreshTokenRequest,
  logout,
  verifyUsername,
  resetPassword,
  getCustomers,
  addCustomer,
  getStatusColor,
  getDashboard,
  addNote,
  getNotes,
  editNote,
  deleteNote,
  calculateProbability,
  updateCustomerProbability,
  getCustomerInsight
};