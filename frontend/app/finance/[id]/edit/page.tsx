'use client'

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeftIcon,
  CurrencyDollarIcon,
  CalendarIcon,
  DocumentTextIcon,
  BuildingOfficeIcon,
  ChartBarIcon,
  TagIcon
} from '@heroicons/react/24/outline';
import Layout from '../../../components/Layout/Layout';
import { useAuthStore } from '../../../stores/authStore';
import financeApi from '../../../services/financeApi';
import apiService from '../../../services/api';

interface FinanceFormData {
  year: number;
  budget_amount: number;
  actual_amount: number;
  performance_percentage: number;
  budget_type: string;
  description: string;
  document_id?: number;
  regulation_id?: number;
  category_id?: number;
}

interface Document {
  id: number;
  title: string;
}

interface Regulation {
  id: number;
  title: string;
}

interface Category {
  id: number;
  name: string;
}

const EditFinancePage: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const financeId = params.id as string;
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState('');
  const [documents, setDocuments] = useState<Document[]>([]);
  const [regulations, setRegulations] = useState<Regulation[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [formData, setFormData] = useState<FinanceFormData>({
    year: new Date().getFullYear(),
    budget_amount: 0,
    actual_amount: 0,
    performance_percentage: 0,
    budget_type: 'operational',
    description: ''
  });

  useEffect(() => {
    if (financeId) {
      fetchFinance();
      fetchRelatedData();
    }
  }, [financeId]);

  const fetchFinance = async () => {
    try {
      const response = await financeApi.getFinance(parseInt(financeId));
      const finance = response;
      
      setFormData({
        year: finance.year || new Date().getFullYear(),
        budget_amount: finance.amount || 0,
        actual_amount: finance.amount || 0,
        performance_percentage: finance.performance_percentage || 0,
        budget_type: finance.budget_type || 'original',
        description: finance.description || '',
        document_id: finance.document_id,
        regulation_id: finance.regulation_id,
        category_id: finance.category_id
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch finance record');
    } finally {
      setInitialLoading(false);
    }
  };

  const fetchRelatedData = async () => {
    try {
      const [docsResponse, regsResponse, catsResponse] = await Promise.all([
        apiService.getDocuments({ page: 1, per_page: 100 }),
        apiService.getRegulations({ page: 1, per_page: 100 }),
        apiService.getCategories()
      ]);
      
      setDocuments(docsResponse.data || []);
      setRegulations(regsResponse.data || []);
      setCategories(catsResponse.data || []);
    } catch (err) {
      console.error('Failed to fetch related data:', err);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.budget_amount <= 0) {
      setError('Budget amount must be greater than 0');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      await financeApi.updateFinance(parseInt(financeId), {
        ...formData,
        budget_type: formData.budget_type as 'original' | 'actual'
      });
      router.push('/finance');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update finance record');
    } finally {
      setLoading(false);
    }
  };

  if (!user || (user.role !== 'admin' && user.role !== 'editor')) {
    return (
      <Layout>
        <div className="container-custom py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">Access Denied</h1>
            <p className="text-gray-600 mt-2">You must be an admin or editor to edit finance records.</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (initialLoading) {
    return (
      <Layout>
        <div className="container-custom py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="text-gray-600 mt-4">Loading finance record...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-custom py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/finance"
            className="inline-flex items-center text-sm text-primary-600 hover:text-primary-500 mb-4"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Finance
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-900">Edit Finance Record</h1>
          <p className="text-gray-600 mt-1">Update finance record details</p>
        </div>

        {/* Form */}
        <div className="max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md p-4">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            {/* Basic Information */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
                    <CalendarIcon className="h-4 w-4 inline mr-1" />
                    Year *
                  </label>
                  <input
                    type="number"
                    id="year"
                    name="year"
                    value={formData.year}
                    onChange={handleInputChange}
                    min="2000"
                    max="2100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="budget_type" className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Type
                  </label>
                  <select
                    id="budget_type"
                    name="budget_type"
                    value={formData.budget_type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="operational">Operational</option>
                    <option value="capital">Capital</option>
                    <option value="emergency">Emergency</option>
                    <option value="research">Research</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Financial Data */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Financial Data</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="budget_amount" className="block text-sm font-medium text-gray-700 mb-2">
                    <CurrencyDollarIcon className="h-4 w-4 inline mr-1" />
                    Budget Amount *
                  </label>
                  <input
                    type="number"
                    id="budget_amount"
                    name="budget_amount"
                    value={formData.budget_amount}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="0.00"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="actual_amount" className="block text-sm font-medium text-gray-700 mb-2">
                    <CurrencyDollarIcon className="h-4 w-4 inline mr-1" />
                    Actual Amount
                  </label>
                  <input
                    type="number"
                    id="actual_amount"
                    name="actual_amount"
                    value={formData.actual_amount}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label htmlFor="performance_percentage" className="block text-sm font-medium text-gray-700 mb-2">
                    <ChartBarIcon className="h-4 w-4 inline mr-1" />
                    Performance %
                  </label>
                  <input
                    type="number"
                    id="performance_percentage"
                    name="performance_percentage"
                    value={formData.performance_percentage}
                    onChange={handleInputChange}
                    min="0"
                    max="100"
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="0.0"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Description</h3>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Enter description"
                />
              </div>
            </div>

            {/* Related Entities */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Related Entities</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="document_id" className="block text-sm font-medium text-gray-700 mb-2">
                    <DocumentTextIcon className="h-4 w-4 inline mr-1" />
                    Related Document
                  </label>
                  <select
                    id="document_id"
                    name="document_id"
                    value={formData.document_id || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Select a document (optional)</option>
                    {documents.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="regulation_id" className="block text-sm font-medium text-gray-700 mb-2">
                    Related Regulation
                  </label>
                  <select
                    id="regulation_id"
                    name="regulation_id"
                    value={formData.regulation_id || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Select a regulation (optional)</option>
                    {regulations.map((reg) => (
                      <option key={reg.id} value={reg.id}>
                        {reg.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="category_id" className="block text-sm font-medium text-gray-700 mb-2">
                    <TagIcon className="h-4 w-4 inline mr-1" />
                    Category
                  </label>
                  <select
                    id="category_id"
                    name="category_id"
                    value={formData.category_id || ''}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Select a category (optional)</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-3">
              <Link
                href="/finance"
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Finance Record'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default EditFinancePage;
