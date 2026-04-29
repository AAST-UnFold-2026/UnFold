import { getTokenCookie } from "@/lib/cookie-token";
import { User } from '../components/admin/user-management/data';
import { UserStatus } from '../components/admin/user-management/StatusBadge';

const API_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5001/api';

function getUrl(path: string) {
  return `${API_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function authHeaders(): Record<string, string> {
  const token = getTokenCookie();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// Map frontend status to backend status
const statusToBackend = (status: UserStatus): string => {
  switch (status) {
    case 'Approved':
      return 'active';
    case 'Rejected':
      return 'inactive'; // or 'rejected' if backend supports it
    case 'Suspended':
      return 'suspended';
    case 'Pending':
      return 'pending';
    default:
      return 'active';
  }
};

// Map backend status to frontend status
const statusToFrontend = (status: string): UserStatus => {
  switch (status) {
    case 'active':
      return 'Approved';
    case 'inactive':
    case 'rejected':
      return 'Rejected';
    case 'suspended':
      return 'Suspended';
    case 'pending':
      return 'Pending';
    default:
      return 'Pending';
  }
};

export const fetchUsers = async (): Promise<User[]> => {
  try {
    const res = await fetch(getUrl('users'), {
      headers: authHeaders(),
    });
    
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.users) {
        // Map backend status back to frontend status
        return data.users.map((u: any) => ({
          ...u,
          status: statusToFrontend(u.status)
        }));
      }
    }
    return [];
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};

export const updateUserStatus = async (userId: string, newStatus: UserStatus): Promise<boolean> => {
  try {
    const backendStatus = statusToBackend(newStatus);
    const res = await fetch(getUrl(`users/${userId}`), {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ status: backendStatus })
    });
    
    if (res.ok) {
      const data = await res.json();
      return !!data.success;
    }
    return false;
  } catch (error) {
    console.error('Error updating user status:', error);
    throw error;
  }
};

export const bulkUpdateUserStatus = async (userIds: string[], newStatus: UserStatus): Promise<boolean> => {
  try {
    // Fire all requests concurrently
    await Promise.all(userIds.map(id => updateUserStatus(id, newStatus)));
    return true;
  } catch (error) {
    console.error('Error in bulk status update:', error);
    throw error;
  }
};
