const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
  // Auth - Simple signup/login
  async createDemoUser(userData: any) {
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      
      if (!response.ok) {
        const error = await response.json();
        return { error: error.error || 'Signup failed' };
      }
      
      return await response.json();
    } catch (error: any) {
      console.error('API Error:', error);
      return { error: 'Cannot connect to server. Make sure backend is running.' };
    }
  },

  async loginUser(userData: any) {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      
      if (!response.ok) {
        const error = await response.json();
        return { error: error.error || 'Login failed' };
      }
      
      return await response.json();
    } catch (error: any) {
      console.error('API Error:', error);
      return { error: 'Cannot connect to server. Make sure backend is running.' };
    }
  },

  // Auth - Firebase (optional)
  async googleAuth(userData: any) {
    const response = await fetch(`${API_URL}/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  async completeRegistration(userData: any) {
    const response = await fetch(`${API_URL}/auth/complete-registration`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  async getCurrentUser(userId: string) {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: { 'x-user-id': userId }
    });
    return response.json();
  },

  // Users
  async getUsers(filters?: any) {
    const query = new URLSearchParams(filters).toString();
    const response = await fetch(`${API_URL}/users?${query}`);
    return response.json();
  },

  async getUser(userId: string) {
    const response = await fetch(`${API_URL}/users/${userId}`);
    return response.json();
  },

  async updateUser(userId: string, data: any) {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  // Matches
  async getPotentialMatches(userId: string) {
    const response = await fetch(`${API_URL}/matches/potential/${userId}`);
    return response.json();
  },

  async getUserMatches(userId: string) {
    const response = await fetch(`${API_URL}/matches/user/${userId}`);
    return response.json();
  },

  async createMatch(matchData: any) {
    const response = await fetch(`${API_URL}/matches`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(matchData)
    });
    return response.json();
  },

  async updateMatch(matchId: string, status: string) {
    const response = await fetch(`${API_URL}/matches/${matchId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return response.json();
  },

  // Groups
  async getGroups() {
    const response = await fetch(`${API_URL}/groups`);
    return response.json();
  },

  async getGroup(groupId: string) {
    const response = await fetch(`${API_URL}/groups/${groupId}`);
    return response.json();
  },

  async createGroup(groupData: any) {
    const response = await fetch(`${API_URL}/groups`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(groupData)
    });
    return response.json();
  },

  async joinGroup(groupId: string, userId: string) {
    const response = await fetch(`${API_URL}/groups/${groupId}/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });
    return response.json();
  },

  async leaveGroup(groupId: string, userId: string) {
    const response = await fetch(`${API_URL}/groups/${groupId}/leave`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });
    return response.json();
  },

  // Messages
  async getPrivateMessages(user1: string, user2: string) {
    const response = await fetch(`${API_URL}/messages/private/${user1}/${user2}`);
    return response.json();
  },

  async getGroupMessages(groupId: string) {
    const response = await fetch(`${API_URL}/messages/group/${groupId}`);
    return response.json();
  },

  // Schedules
  async getUserSchedules(userId: string) {
    const response = await fetch(`${API_URL}/schedules/user/${userId}`);
    return response.json();
  },

  async createSchedule(scheduleData: any) {
    const response = await fetch(`${API_URL}/schedules`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(scheduleData)
    });
    return response.json();
  },

  async updateSchedule(scheduleId: string, data: any) {
    const response = await fetch(`${API_URL}/schedules/${scheduleId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async deleteSchedule(scheduleId: string) {
    const response = await fetch(`${API_URL}/schedules/${scheduleId}`, {
      method: 'DELETE'
    });
    return response.json();
  }
};
