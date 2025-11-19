import api from './api';

export const getLinkedinData = async () => {
  try {
   const response =await  api.get('/HomeClapping/GetClientDetails', {
    skipAuth: true,
    });
    console.log(response.data)
    return response.data;
    
  } catch (error) {
    throw error;
  }
};
export const getRoles = async () => {
  try {
   const response =await  api.get('/HomeClapping/GetRoles');
    console.log(response.data)
    return response.data;
    
  } catch (error) {
    throw error;
  }
};
export const updateProfile = async (payload: any) => {
  try {
    console.log('Payload:', payload);

  const response = await api.post('/Profile/UpdateProfile', payload, {
  headers: {
    'Content-Type': 'multipart/form-data', // required for Axios
  },
});

    console.log('Response:', response.data);
    return response.data;

  } catch (error: any) {
    console.error('Update profile failed:', error?.response?.data || error.message);
    throw error;
  }
};

export const getUserDetails = async (userid:any) => {
  try {
    const response = await api.get('/Profile/Profiledetails',{
  params: {
    User_id: userid
  }
});

    console.log('Response:', response.data);
    return response.data;

  } catch (error: any) {
    console.error('Update profile failed:', error?.response?.data || error.message);
    throw error;
  }
};


export const GetUnreadNotificationCount = async (payload:any) => {
  try {
    const queryString = new URLSearchParams(payload).toString();
    const response = await api.get('/InAppNotification/GetUnreadNotificationCount'+`?${queryString}`,{
  // params: {
  //   userId: payload.UserId,
  // }
});

    console.log('Count:', response.data);
    return response.data;

  } catch (error: any) {
    console.error('Update NotificationCount failed:', error?.response?.data || error.message);
    throw error;
  }
};

export const GetNotifications = async (payload:any) => {
  try {
    const queryString = new URLSearchParams(payload).toString();
    const response = await api.get('/InAppNotification/GetNotifications'+`?${queryString}`,{
  // params: {
  //   userId: payload.UserId,
  //   pageNumber: payload.PageNumber,
  //   pageSize: payload.PageSize,
  //   filter: payload.Filter,
  // }
});

    console.log('Response:', response.data);
    return response.data;

  } catch (error: any) {
    console.error('Update GetNotifications failed:',
    error?.response?.data || error.message, payload
  );
    throw error;
  }
};







