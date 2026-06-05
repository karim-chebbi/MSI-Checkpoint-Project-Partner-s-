import {useCallback, useState} from "react";
import apiService from "../services/ApiService";
import type {UserType} from "../types";

const useUsers = () => {
  const [customers, setCustomers] = useState<UserType[]>([]);
  const [admins, setAdmins] = useState<UserType[]>([]);
  const [loadingCustomers, setLoadingCustomers] = useState(false);
  const [loadingAdmins, setLoadingAdmins] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [totalAdmins, setTotalAdmins] = useState(0);

  const fetchCustomers = useCallback(async () => {
    setLoadingCustomers(true);
    setError(null);
    try {
      const response = await apiService.getUsers();
      if (response.data) {
        setCustomers(response.data.results);
        setTotalCustomers(response.data.count);
      }
    } catch (err: any) {
      setError(err?.message || "Failed to fetch users");
    } finally {
      setLoadingCustomers(false);
    }
  }, []);

  const fetchAdmins = useCallback(async () => {
    setLoadingAdmins(true);
    setError(null);
    try {
      const response = await apiService.getAdmins();
      if (response.data) {
        setAdmins(response.data.results);
        setTotalAdmins(response.data.count);
      }
    } catch (err: any) {
      setError(err?.message || "Failed to fetch admins");
    } finally {
      setLoadingAdmins(false);
    }
  }, []);

  return {
    users: [...customers, ...admins],
    total: totalAdmins + totalCustomers,
    customers,
    loadingCustomers,
    loadingAdmins,
    error,
    fetchCustomers,
    fetchAdmins
  };
};

export default useUsers;

