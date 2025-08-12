"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeftIcon,
  TagIcon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import Layout from '../../../components/Layout/Layout';
import { useAuthStore } from '../../../stores/authStore';
import apiService from '../../../services/api';
import { Category } from '../../../types';

interface CategoryFormData {
  name: string;
  description: string;
  slug: string;
  color: string;
  sort_order: number;
  is_active: boolean;
  parent_category_id: number | null;
}

const AdminNewCategoryPage: React.FC = () => {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [parentCategories, setParentCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState<CategoryFormData>({
    name: '',
    description: '',
    slug: '',
    color: '#3B82F6',
    sort_order: 0,
    is_active: true,
    parent_category_id: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      router.push('/dashboard');
      return;
    }
    fetchParentCategories();
  }, [isAuthenticated, user, router]);

  const fetchParentCategories = async () => {
    try {
      const response = await apiService.getCategories();
      setParentCategories(response.data);
    } catch (err: any) {
      console.error('Failed to fetch parent categories:', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (name === 'sort_order') {
      setFormData(prev => ({ ...prev, [name]: parseInt(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
      if (name === "name") {
        const slug = value.toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .replace(/-+/g, '-')
          .trim();
        setFormData(prev => ({ ...prev, slug }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const payload = {
        name: formData.name,
        slug: formData.slug,
        description: formData.description,
        color: formData.color,
        icon: 'tag',
        sort_order: formData.sort_order,
        parent_category_id: formData.parent_category_id,
        is_active: formData.is_active,
      };
      const resp = await apiService.createCategory(payload);
      setSuccess('Category created successfully!');
      setTimeout(() => {
        router.push(`/admin/categories`);
      }, 1200);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create category');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated || user?.role !== 'admin') return null;

  return (
    <Layout>
      <div className="container-custom py-8">
        <div className="mb-8">
          <Link href="/admin/categories" className="inline-flex items-center text-sm text-primary-600 hover:text-primary-500 mb-4">
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Categories
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
            <TagIcon className="h-8 w-8 mr-3 text-primary-600" />
            New Category (Admin)
          </h1>
          <p className="text-gray-600">Create a new category</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6 flex items-center">
            <XMarkIcon className="h-5 w-5 mr-2" />
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md mb-6 flex items-center">
            <CheckIcon className="h-5 w-5 mr-2" />
            {success}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                <input id="name" name="name" required value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
              </div>
              <div>
                <label htmlFor="slug" className="block text-sm font-medium text-gray-700 mb-2">Slug *</label>
                <input id="slug" name="slug" required value={formData.slug} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea id="description" name="description" rows={4} value={formData.description} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
              </div>
              <div>
                <label htmlFor="color" className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                <input type="color" id="color" name="color" value={formData.color} onChange={handleChange} className="w-16 h-10 p-0 border border-gray-300 rounded" />
              </div>
              <div>
                <label htmlFor="sort_order" className="block text-sm font-medium text-gray-700 mb-2">Sort Order</label>
                <input type="number" id="sort_order" name="sort_order" value={formData.sort_order} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
              </div>
              <div>
                <label htmlFor="parent_category_id" className="block text-sm font-medium text-gray-700 mb-2">Parent Category</label>
                <select id="parent_category_id" name="parent_category_id" value={formData.parent_category_id ?? ''} onChange={(e) => setFormData(prev => ({ ...prev, parent_category_id: e.target.value ? parseInt(e.target.value) : null }))} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                  <option value="">None</option>
                  {parentCategories.map(pc => (
                    <option key={pc.id} value={pc.id}>{pc.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center">
                <input type="checkbox" id="is_active" name="is_active" checked={formData.is_active} onChange={handleChange} className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500" />
                <label htmlFor="is_active" className="ml-2 block text-sm text-gray-700">Active</label>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <button type="button" onClick={() => router.push('/admin/categories')} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">Cancel</button>
              <button type="submit" disabled={loading} className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500">
                {loading ? 'Saving...' : 'Create Category'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default AdminNewCategoryPage;

