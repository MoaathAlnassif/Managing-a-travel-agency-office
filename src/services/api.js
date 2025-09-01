import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  withCredentials: true,
});


export const setAuthToken = (token) => {
  if (token) {
    axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axiosInstance.defaults.headers.common['Authorization'];
  }
};

export const adminLogin = async (email, password) => {

  
  try {
    const response = await axiosInstance.post(`/admin/login`, {
      email,
      password
    }, {
      headers: { 'Content-Type': 'application/json' }
    });
    return response.data;
  } catch (error) {
    console.log(error.response);
    throw error.response?.data || { message: 'Login failed' };
  }
};



export const fetchAllUsers = async () => {
  try {
    const response = await axiosInstance.get('/admin/users');
    return response.data;
  } catch (error) {
    console.error(error.response);
    throw error.response?.data || { message: 'Failed to fetch users' };
  }
};




export const getAllFlights = async () => {
      const token = localStorage.getItem("admin_token");

  try {
    const response = await axiosInstance.get('/admin/flight',{
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data.flights;
  } catch (error) {
    console.error(error.response);
    throw error.response?.data || { message: 'Failed to fetch flight  ' };
  }
};



export const deleteFlightById = async (id) => {
  try {
    const response = await axiosInstance.delete(`/admin/flight/${id}`, {
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting flight:", error);
    throw error;
  }
};





export const fetchUserById = async (id) => {
  try {
    const response = await axiosInstance.get(`/admin/users/${id}`);
    return response.data.user;
  } catch (error) {
    console.error(error);
    throw new Error('فشل في جلب بيانات المستخدم');
  }
};




export const updateFlight = async (id, flightData) => {
  try {
    const response = await axiosInstance.put(`/admin/flight/${id}`, flightData);
    return response.data;
  } catch (error) {
    console.error("Error updating flight:", error);
    throw error;
  }
};




export const createFlight = async (flightData) => {
      const token = localStorage.getItem("admin_token");

  const response = await axiosInstance.post("/admin/flight", flightData,{
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  return response.data;
};





export const getFlightById = async (id) => {
  const response = await axiosInstance.get(`/admin/flight/${id}`);
  return response.data.flight;
};




export const getAllVisas = async () => {
      const token = localStorage.getItem("admin_token");

  try {
    const response = await axiosInstance.get('/admin/visa',{
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data.visas;
  } catch (error) {
    console.error(error.response);
    throw error.response?.data || { message: 'Failed to fetch visa  ' };
  }
};



export const addVisa = async (visaData) => {
  const response = await axiosInstance.post("/admin/visa", visaData);
  return response.data;
};



export const deleteVisaById = async (id) => {
  try {
    const response = await axiosInstance.delete(`/admin/visa/${id}`, {
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting visa:", error);
    throw error;
  }
};







export const updateVisaById = async (id, visaData) => {
  try {
    const response = await axiosInstance.put(`/admin/visa/${id}`, visaData);
    return response.data;
  } catch (error) {
    console.error("Error updating visa:", error);
    throw error;
  }
};



export const getVisaById = async (id) => {
  const response = await axiosInstance.get(`/admin/visa/${id}`);
  return response.data.visa;
};


export const getAllHajTrips = async () => {
      const token = localStorage.getItem("admin_token");

  try {
    const response = await axiosInstance.get('/admin/haj',{
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data.trips;
  } catch (error) {
    console.error(error.response);
    throw error.response?.data || { message: 'Failed to fetch visa  ' };
  }
};



export const addHajTrip = async (tripData) => {
    const token = localStorage.getItem("admin_token");

  const response = await axiosInstance.post('/admin/haj', tripData,{
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
  return response.data;
};


export const deleteHajTrip = async (id) => {
      const token = localStorage.getItem("admin_token");

  try {
    const response = await axiosInstance.delete(`/admin/haj/${id}`,{
      
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting HajTrip:", error);
    throw error;
  }
};




export const updateHajTrip = async (id, tripData) => {
  try {
    const response = await axiosInstance.put(`/admin/haj/${id}`, tripData);
    return response.data;
  } catch (error) {
    console.error("Error updating trip:", error);
    throw error;
  }
};

export const getHajTripById = async (id) => {
        const token = localStorage.getItem("admin_token");

  const response = await axiosInstance.get(`/admin/haj/${id}`,{
      
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  return response.data.trip;
};







export const getAllBookings = async () => {
  const token = localStorage.getItem('admin_token');
  const response = await axiosInstance.get('/admin/bookings', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data.bookings;
};



export const getBookingById = async (id) => {
  const token = localStorage.getItem('admin_token');
  const response = await axiosInstance.get(`/admin/bookings/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data.visa;
};



export const updateBookingStatus = async (id, status,rejection_reason = '') => {
  const token = localStorage.getItem("admin_token");
  await axiosInstance.put(`/admin/bookings/${id}/status`, {
     status ,
    ...(status === 'rejected' ? { rejection_reason } : {})
    
    }, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
};



export const getAllVisaBookings = async () => {
  const token = localStorage.getItem('admin_token');
  const response = await axiosInstance.get('/admin/visa-bookings', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data.data;
};





export const updateVisaBookingStatus = async (bookingId, status,rejection_reason = '') => {
    const token = localStorage.getItem('admin_token');

  try {
    const response = await axiosInstance.post('/admin/visa-booking/update', {
      visa_booking_id: bookingId,
      status,
    ...(status === 'rejected' ? { rejection_reason } : {})
    }, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
    return response.data;
  } catch (error) {
    console.error(`خطأ في تحديث حالة الحجز رقم ${bookingId}:`, error);
    throw error;
  }
};




export const getAllPassportRequests = async () => {
  const token = localStorage.getItem('admin_token');
  if (token) setAuthToken(token);
  const res = await axiosInstance.get('/admin/passport-requests');
  return res.data.data;
};





export const handlePassportRequest = async (id, status, rejection_reason = '') => {
  const token = localStorage.getItem('admin_token');
  if (token) setAuthToken(token);
  const res = await axiosInstance.post('/admin/passport-request/handle', {
    passport_request_id: id,
    status,
    ...(status === 'rejected' ? { rejection_reason } : {})
  });
  return res.data;
};


export const handleHajBookingRequest = async (bookingId, status, rejection_reason = '') => {
  const token = localStorage.getItem('admin_token');
  if (token) setAuthToken(token);
  const res = await axiosInstance.post('/admin/haj-booking/handle', {
    haj_booking_id: bookingId,
    status,
    ...(status === 'rejected' ? { rejection_reason } : {})
  });
  return res.data;
};


export const handleTicketRequest = async (bookingId, status, rejection_reason = '') => {
  const token = localStorage.getItem('admin_token');
  if (token) setAuthToken(token);
  const res = await axiosInstance.post('/admin/ticket-request/handle', {
    ticket_request_id: bookingId,
    status,
    ...(status === 'rejected' ? { rejection_reason } : {})
  });
  return res.data;
};



export const getAllTicketRequests = async () => {
  const token = localStorage.getItem('admin_token');
  if (token) setAuthToken(token);
  const res = await axiosInstance.get('/admin/ticket-requests');
  return res.data.data || [];
};






export const getAllHajBookings = async () => {
  const token = localStorage.getItem('admin_token');
  if (token) setAuthToken(token);
  const res = await axiosInstance.get('/admin/haj-bookings');
  return res.data.data || []; 
};

export const fetchNotifications = async () => {
  const token = localStorage.getItem('admin_token');
  if (token) setAuthToken(token);
  const res = await axiosInstance.get('/notifications');
  return res.data; 
};





export const deleteNotification = async (id) => {
      const token = localStorage.getItem("admin_token");

  try {
    const response = await axiosInstance.delete(`/notifications/${id}`,{
      
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting notification:", error);
    throw error;
  }
};




export const markNotificationRead = async (id) => {
  const token = localStorage.getItem("admin_token");
  const url = `/notifications/${encodeURIComponent(id)}/mark-as-read`;
  try {
    const response = await axiosInstance.patch(url, null, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error marking notification as read:", error);
    throw error;
  }
};





export const getPassportRequestDetails = async (id) => {
  const token = localStorage.getItem('admin_token');
  const response = await axiosInstance.get(`/passports/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data.passport;
};




export const getAllDrivers = async () => {
  try {
    const response = await axiosInstance.get('/admin/taxi/drivers');
    return response?.data.drivers ?? []; 
  } catch (error) {
    console.error(error.response);
    throw error.response?.drivers || { message: 'Failed to fetch drivers' };
  }
};

export const fetchdriverById = async (id) => {
  try {
    const response = await axiosInstance.get(`/admin/taxi/drivers/${id}`);
        console.log(response.data)

    return response.data;
  } 
  
  catch (error) {
    console.error(error);
    throw new Error('فشل في جلب بيانات السائق');
  }
  
};


export const addDriver = async (driverData) => {
  try {
    const response = await axiosInstance.post(`/admin/taxi/drivers`, driverData, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Server Error" };
  }
};



export const getAirports = async () => {
  const res = await axiosInstance.get("/airports");
  return res.data;
};


export const getRequests = async () => {
  const res = await axiosInstance.get("/admin/taxi/requests");
  console.log(res.data)
  return res.data;
};
























































































// Login User
export const loginUser = async (credentials) => {

    try {
      
        const response = await axiosInstance.post('/login', credentials);
        if (response.data && response.data.access_token&&response.data.role) {
            return response;
        } else {
            throw new Error("No token found in the response");
        }
    } catch (error) {
        throw error;
    }
};

// Register User
export const registerUser = async (userData) => {
    try {
        const response = await axiosInstance.post('/register/user', userData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message || "Registration failed";
    }
};

// Register Admin
export const registerAdmin = async (adminData) => {
    try {
        const response = await axiosInstance.post('/register/admin', adminData);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message || "Registration failed";
    }
};

// Upload File
export const uploadFile = async (formData) => {
  const token = localStorage.getItem("access_token");
  try {
    const response = await axiosInstance.post("/upload-file", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    console.error("File upload failed:", error);
    throw error;
  }
};



export const checkInFiles = async (fileIds) => {
  const token = localStorage.getItem("access_token");
  try {
    const response = await axiosInstance.post(
      "/file-checkin",
      { file_ids: fileIds },
      {
        headers: {
           Authorization: `Bearer ${token}`,
          "Content-Type":"application/json"
          },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Check-in failed:", error);
    throw error;
  }
};

export const checkOutFiles = async (fileIds) => {
  const token = localStorage.getItem("access_token");
  try {
    const response = await axiosInstance.post(
      "/file-checkout",
      { file_ids: fileIds },
      {
        headers: {
           Authorization: `Bearer ${token}`,
           "Content-Type":"application/json"

          },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Check-out failed:", error);
    throw error;
  }
};



export const fetchAllFiles = async () => {

  try {

    const token = localStorage.getItem('access_token');

    const response = await axiosInstance.get(`/all-data`, {
      headers: {
        "Authorization": `Bearer ${token}`, // Send token for authentication
      },
    });

    if (response.status === 200) {
      return response.data; // Return the list of groups
    }  
  } catch (error) {
    console.error("Error fetching files:", error);
    throw error; // Re-throw the error to handle it in the interface
  }
};


export const fetchAllGroups = async () => {

  try {

    const token = localStorage.getItem('access_token');

    const response = await axiosInstance.get(`/all-group`, {
      headers: {
        "Authorization": `Bearer ${token}`, // Send token for authentication
      },
    });

    if (response.status === 200) {
      return response.data; // Return the list of groups
    }  
  } catch (error) {
    console.error("Error fetching groups:", error);
    throw error; // Re-throw the error to handle it in the interface
  }
};


export const requestJoinGroup = async (groupId) => {
  try {
    
    var token = localStorage.getItem('access_token');
    
    console.log(token)
    const response = await axiosInstance.get(
      `/group/request-join-user/${groupId}`, // Empty body, as per the provided API structure
      {
        headers: {
          "Authorization": `Bearer ${token}`,
          // Include the Bearer token
        }, 
      }
    );
console.log(response)
    return response; // Return the response data
  } 
  
  catch (error) {

    console.error("Failed to send join request:", error);
    throw error.response ? error.response.data : error.message; // Re-throw the error for further handling
  }
};






export const fetchGroupRequests = async () => {
  var token = localStorage.getItem('access_token');

  try {
    const response = await axiosInstance.get(`/group/requests-list`, {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });

    if (response.status === 200) {
      return response.data; // Return the list of groups
    } // Assuming the response returns a list of requests
  } catch (error) {
    console.error("Error fetching group requests:", error);
    throw error;
  }
};

export const acceptRequest = async (requestId, token) => {
  try {
    const response = await axiosInstance.get(`/accept-join-user/${requestId}?status=approved`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
      body: new URLSearchParams({
        group_id: "1",  // Replace with actual group_id if dynamic
        user_id: requestId,  // Assuming the requestId represents user_id
      }),
    });

    if (response.status === 200) {
      return response.data; // Return the list of groups
    }
    throw new Error("Failed to fetch groups");
  } catch (error) {
    console.error("Error accepting the request:", error);
    throw error;
  }
};





// Fetch Groups
export const fetchGroups = async () => {

  
  try {
    const token = localStorage.getItem("access_token");
    const response = await axiosInstance.get("/user/groups", {
      headers: {
        "Authorization": `Bearer ${token}`, // Send token for authentication
      },
    });

    if (response.status === 200) {
      return response.data; // Return the list of groups
    }
    throw new Error("Failed to fetch groups");
  } catch (error) {
    console.error("Error fetching files:", error);

    throw error; // Re-throw the error for the component to handle
  }
};



export const fetchFileReports = async (fileId) => {
  try {
    const token = localStorage.getItem("access_token");

    const response = await axiosInstance.get(`/file-reports/${fileId}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });
    //console.log(response)

    if (response.status!==200) {
      throw new Error('Failed to fetch file report');
    }
    return  response;
  } catch (error) {
    console.error("Error fetching files:", error);

    console.error(error);
    throw error;
  }
};

// Update User
export const updateUser = async (userId, formData) => {
  const token = localStorage.getItem('access_token'); // Ensure token is available for authorization
  try {
    const response = await axiosInstance.post(`/user-update/${userId}`, formData, {
      headers: {
        'Authorization': `Bearer ${token}`, // Send token for authentication
        'Content-Type': 'multipart/form-data', // Specify form-data type
      },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('An unexpected error occurred');
  }
};


export const createGroup = async (formData) => {
  const token = localStorage.getItem('access_token');

  console.log('Token:', token);
  console.log('FormData:', [...formData.entries()]);

  try {
    const response = await axiosInstance.post('/groups', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log('Response:', response);
    return response.data;
  } catch (error) {
    console.error('Error:', error);
    throw error.response ? error.response.data : error.message;
  }
};


export const updateGroup = async ( groupId,formData) => {
  const token = localStorage.getItem('access_token');
  // const groupId = localStorage.getItem('id'); // Retrieve the token from localStorage
  // Retrieve the token from localStorage

  try {
    const response = await axiosInstance.post(`/updategroup/${groupId}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};



export const updateFile = async (fileId, formData) => {
  const token = localStorage.getItem('access_token'); // Retrieve the token

  try {
    const response = await axiosInstance.post(`/update-file/${fileId}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error updating file:', error);
    throw error.response?.data || error.message || 'Failed to update file.';
  }
};



export const downloadFile = async (fileId) => {
  const token = localStorage.getItem("access_token"); // Adjust token retrieval as needed
  try {
    const response = await axiosInstance.get(`/download-file/${fileId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      responseType: "blob", // Ensure the response is treated as a file
    });

    // Create a download link and trigger the download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `file_${fileId}`); // Adjust filename as necessary
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Error downloading the file:", error);
    throw error;
  }
};




export const deleteGroup = async (groupId) => {
  const token = localStorage.getItem('access_token');
  try {
    const response = await axiosInstance.delete(`/deletegroup/${groupId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error.message;
  }
};

export default axiosInstance;

