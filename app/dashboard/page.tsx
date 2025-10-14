"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { fetchUserData } from "@/utils/api";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          router.push('/login');
          return;
        }
        
        const userData = await fetchUserData();
        setUser(userData);
      } catch (err) {
        setError('Failed to load user data');
        localStorage.removeItem('authToken');
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    router.push('/login');
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <p className="text-red-600">{error}</p>
          <button 
            onClick={() => router.push('/login')}
            className="mt-4 rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between">
            <div className="flex items-center">
              <span className="ml-2 text-xl font-semibold text-gray-900">Stock Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">Welcome, {user?.name || user?.email}</span>
              <button
                onClick={handleLogout}
                className="rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:tracking-tight">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">Welcome to your stock management dashboard</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
            <dt className="truncate text-sm font-medium text-gray-500">Total Stock Items</dt>
            <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">1,234</dd>
          </div>
          <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
            <dt className="truncate text-sm font-medium text-gray-500">Low Stock Alerts</dt>
            <dd className="mt-1 text-3xl font-semibold tracking-tight text-orange-600">23</dd>
          </div>
          <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
            <dt className="truncate text-sm font-medium text-gray-500">Departments</dt>
            <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">8</dd>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div 
            onClick={() => router.push('/stock')}
            className="cursor-pointer rounded-lg bg-white p-6 shadow hover:shadow-lg transition-shadow"
          >
            <h3 className="text-lg font-medium text-gray-900">Manage Stock</h3>
            <p className="mt-2 text-sm text-gray-500">View and manage your inventory items</p>
          </div>
          <div 
            onClick={() => router.push('/departments')}
            className="cursor-pointer rounded-lg bg-white p-6 shadow hover:shadow-lg transition-shadow"
          >
            <h3 className="text-lg font-medium text-gray-900">Departments</h3>
            <p className="mt-2 text-sm text-gray-500">Manage your organization departments</p>
          </div>
        </div>
      </main>
    </div>
  );
}
