import axios from 'axios';

const authApi = {
  login: async ({username, password}) => {
    try {
      const response = await axios.post(
        // '/service/oauth/token',
        'https://kvptex.pixelabtech.com/service/oauth/token',
        new URLSearchParams({
          grant_type: 'password',
          username: username,
          password: password,
          scope: 'read_write'
        }),
        {
          headers: {
            'Authorization': 'Basic ' + btoa('Ab1EcomShopping:AB1$Play!*ECom^ShOppinG@!!'),
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );
      return response;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  }
};

export default authApi;