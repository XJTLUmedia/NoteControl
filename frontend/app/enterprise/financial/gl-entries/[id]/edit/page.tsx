'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { financialApi } from '../../../../../services/enterpriseApi';
import { GeneralLedger, ChartOfAccounts } from '../../../../../types/enterprise';

const EditGLEntryPage: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const entryId = parseInt(params.id as string);
  
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<ChartOfAccounts[]>([]);
  const [formData, setFormData] = useState<Partial<GeneralLedger>>({
    entry_number: '',
    transaction_date: '',
    description: '',
    account_id: 0,
    debit_amount: 0,
    credit_amount: 0,
    currency_code: 'USD',
    reference_number: '',
    status: 'pending',
    fiscal_year: new Date().getFullYear(),
    fiscal_period: new Date().getMonth() + 1,
    source_document_type: '',
    source_document_id: undefined,
    reconciliation_status: 'unreconciled',
    metadata: ''
  });

  useEffect(() => {
    if (entryId) {
      fetchEntry();
      fetchAccounts();
    }
  }, [entryId]);

  const fetchEntry = async () => {
    try {
      setFetchLoading(true);
      const response = await financialApi.getGLEntry(entryId);
      const entry = response.data;
      setFormData({
        ...entry,
        transaction_date: entry.transaction_date.split('T')[0], // Format for date input
      });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch GL entry');
    } finally {
      setFetchLoading(false);
    }
  };

  const fetchAccounts = async () => {
    try {
      const response = await financialApi.getAccounts();
      setAccounts(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch accounts');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await financialApi.updateGLEntry(entryId, formData);
      router.push(`/enterprise/financial/gl-entries/${entryId}`);
    } catch (err: any) {
      setError(err.message || 'Failed to update GL entry');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  if (fetchLoading) return <div className="p-6">Loading GL entry...</div>;
  if (error && fetchLoading) return <div className="p-6 text-red-600">Error: {error}</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Edit GL Entry</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => router.push(`/enterprise/financial/gl-entries/${entryId}`)}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Entry Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Entry Number *
            </label>
            <input
              type="text"
              name="entry_number"
              value={formData.entry_number}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., GL-2025-001"
            />
          </div>

          {/* Transaction Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transaction Date *
            </label>
            <input
              type="date"
              name="transaction_date"
              value={formData.transaction_date}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Account */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Account *
            </label>
            <select
              name="account_id"
              value={formData.account_id}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Account</option>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.account_code} - {account.account_name}
                </option>
              ))}
            </select>
          </div>

          {/* Currency Code */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Currency Code
            </label>
            <input
              type="text"
              name="currency_code"
              value={formData.currency_code}
              onChange={handleChange}
              maxLength={3}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="USD"
            />
          </div>

          {/* Debit Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Debit Amount
            </label>
            <input
              type="number"
              name="debit_amount"
              value={formData.debit_amount}
              onChange={handleChange}
              step="0.01"
              min="0"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Credit Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Credit Amount
            </label>
            <input
              type="number"
              name="credit_amount"
              value={formData.credit_amount}
              onChange={handleChange}
              step="0.01"
              min="0"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Reference Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reference Number
            </label>
            <input
              type="text"
              name="reference_number"
              value={formData.reference_number}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="pending">Pending</option>
              <option value="posted">Posted</option>
              <option value="reconciled">Reconciled</option>
            </select>
          </div>

          {/* Fiscal Year */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fiscal Year
            </label>
            <input
              type="number"
              name="fiscal_year"
              value={formData.fiscal_year}
              onChange={handleChange}
              min="2000"
              max="2100"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Fiscal Period */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fiscal Period
            </label>
            <input
              type="number"
              name="fiscal_period"
              value={formData.fiscal_period}
              onChange={handleChange}
              min="1"
              max="12"
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Source Document Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Source Document Type
            </label>
            <input
              type="text"
              name="source_document_type"
              value={formData.source_document_type}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Invoice, Receipt, Journal"
            />
          </div>

          {/* Reconciliation Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reconciliation Status
            </label>
            <select
              name="reconciliation_status"
              value={formData.reconciliation_status}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="unreconciled">Unreconciled</option>
              <option value="reconciled">Reconciled</option>
              <option value="partially_reconciled">Partially Reconciled</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Entry description..."
          />
        </div>

        {/* Submit Button */}
        <div className="mt-8 flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.push(`/enterprise/financial/gl-entries/${entryId}`)}
            className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Entry'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditGLEntryPage;
