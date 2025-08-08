import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function ServiceManagement() {
  const { t } = useTranslation();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    fee: '',
    status: 'active',
    eligibilityCriteria: '',
    approvalWorkflow: 'automatic'
  });

  // Fetch services on component mount
  useEffect(() => {
    const fetchServices = async () => {
      try {
        // TODO: Replace with actual API call
        // Simulated API response
        const mockServices = [
          { 
            id: 1, 
            name: 'Tuition Payment', 
            description: 'Regular tuition payment for enrolled students',
            fee: '500000', 
            status: 'active',
            eligibilityCriteria: 'Enrolled students only',
            approvalWorkflow: 'automatic',
            createdAt: '2025-01-15'
          },
          { 
            id: 2, 
            name: 'Transcript Request', 
            description: 'Official transcript request service',
            fee: '5000', 
            status: 'active',
            eligibilityCriteria: 'All current and former students',
            approvalWorkflow: 'manual',
            createdAt: '2025-02-10'
          },
          { 
            id: 3, 
            name: 'Library Fine Payment', 
            description: 'Payment for library late returns or damages',
            fee: 'variable', 
            status: 'active',
            eligibilityCriteria: 'Students with library fines',
            approvalWorkflow: 'automatic',
            createdAt: '2025-03-05'
          },
          { 
            id: 4, 
            name: 'Dormitory Application', 
            description: 'Application for on-campus housing',
            fee: '10000', 
            status: 'inactive',
            eligibilityCriteria: 'Full-time students only',
            approvalWorkflow: 'manual',
            createdAt: '2025-04-20'
          },
        ];
        
        setTimeout(() => {
          setServices(mockServices);
          setLoading(false);
        }, 800); // Simulate network delay
      } catch (err) {
        console.error('Error fetching services:', err);
        setError('Failed to load services. Please try again later.');
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddService = (e) => {
    e.preventDefault();
    
    // TODO: Replace with actual API call to create service
    const newService = {
      id: services.length + 1,
      ...formData,
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setServices([...services, newService]);
    setShowAddServiceModal(false);
    setFormData({
      name: '',
      description: '',
      fee: '',
      status: 'active',
      eligibilityCriteria: '',
      approvalWorkflow: 'automatic'
    });
  };

  const handleEditService = (service) => {
    setSelectedService(service);
    setFormData({
      name: service.name,
      description: service.description,
      fee: service.fee,
      status: service.status,
      eligibilityCriteria: service.eligibilityCriteria,
      approvalWorkflow: service.approvalWorkflow
    });
  };

  const handleUpdateService = (e) => {
    e.preventDefault();
    
    // TODO: Replace with actual API call to update service
    const updatedServices = services.map(service => 
      service.id === selectedService.id ? { ...service, ...formData } : service
    );
    
    setServices(updatedServices);
    setSelectedService(null);
  };

  const handleDeleteService = (serviceId) => {
    // TODO: Replace with actual API call to delete service
    const updatedServices = services.filter(service => service.id !== serviceId);
    setServices(updatedServices);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>;
  }

  if (error) {
    return <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
      {error}
    </div>;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">{t('admin.service_management', 'Service Management')}</h2>
        <button 
          onClick={() => setShowAddServiceModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          {t('admin.add_service', 'Add Service')}
        </button>
      </div>

      {/* Service Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">ID</th>
              <th className="py-3 px-6 text-left">Name</th>
              <th className="py-3 px-6 text-left">Description</th>
              <th className="py-3 px-6 text-left">Fee</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-left">Approval</th>
              <th className="py-3 px-6 text-left">Created</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm">
            {services.map(service => (
              <tr key={service.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6 text-left">{service.id}</td>
                <td className="py-3 px-6 text-left">{service.name}</td>
                <td className="py-3 px-6 text-left">{service.description}</td>
                <td className="py-3 px-6 text-left">{service.fee}</td>
                <td className="py-3 px-6 text-left">
                  <span className={`py-1 px-3 rounded-full text-xs ${
                    service.status === 'active' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                  }`}>
                    {service.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-left">
                  <span className={`py-1 px-3 rounded-full text-xs ${
                    service.approvalWorkflow === 'automatic' ? 'bg-blue-200 text-blue-800' : 'bg-yellow-200 text-yellow-800'
                  }`}>
                    {service.approvalWorkflow}
                  </span>
                </td>
                <td className="py-3 px-6 text-left">{service.createdAt}</td>
                <td className="py-3 px-6 text-center">
                  <div className="flex item-center justify-center">
                    <button 
                      onClick={() => handleEditService(service)}
                      className="transform hover:text-blue-500 hover:scale-110 mr-3"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    <button 
                      onClick={() => handleDeleteService(service.id)}
                      className="transform hover:text-red-500 hover:scale-110"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Service Modal */}
      {showAddServiceModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h3 className="text-xl font-semibold mb-4">{t('admin.add_new_service', 'Add New Service')}</h3>
            <form onSubmit={handleAddService}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                  {t('admin.service_name', 'Service Name')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
                  {t('admin.description', 'Description')}
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="description"
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="fee">
                  {t('admin.fee', 'Fee')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="fee"
                  type="text"
                  name="fee"
                  value={formData.fee}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="eligibilityCriteria">
                  {t('admin.eligibility_criteria', 'Eligibility Criteria')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="eligibilityCriteria"
                  type="text"
                  name="eligibilityCriteria"
                  value={formData.eligibilityCriteria}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="approvalWorkflow">
                  {t('admin.approval_workflow', 'Approval Workflow')}
                </label>
                <select
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="approvalWorkflow"
                  name="approvalWorkflow"
                  value={formData.approvalWorkflow}
                  onChange={handleInputChange}
                >
                  <option value="automatic">{t('admin.automatic_approval', 'Automatic')}</option>
                  <option value="manual">{t('admin.manual_approval', 'Manual')}</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="status">
                  {t('admin.status', 'Status')}
                </label>
                <select
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="active">{t('admin.status_active', 'Active')}</option>
                  <option value="inactive">{t('admin.status_inactive', 'Inactive')}</option>
                </select>
              </div>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddServiceModal(false)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2"
                >
                  {t('admin.cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                  {t('admin.save', 'Save')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Service Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full">
            <h3 className="text-xl font-semibold mb-4">{t('admin.edit_service', 'Edit Service')}</h3>
            <form onSubmit={handleUpdateService}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="edit-name">
                  {t('admin.service_name', 'Service Name')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="edit-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="edit-description">
                  {t('admin.description', 'Description')}
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="edit-description"
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="edit-fee">
                  {t('admin.fee', 'Fee')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="edit-fee"
                  type="text"
                  name="fee"
                  value={formData.fee}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="edit-eligibilityCriteria">
                  {t('admin.eligibility_criteria', 'Eligibility Criteria')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="edit-eligibilityCriteria"
                  type="text"
                  name="eligibilityCriteria"
                  value={formData.eligibilityCriteria}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="edit-approvalWorkflow">
                  {t('admin.approval_workflow', 'Approval Workflow')}
                </label>
                <select
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="edit-approvalWorkflow"
                  name="approvalWorkflow"
                  value={formData.approvalWorkflow}
                  onChange={handleInputChange}
                >
                  <option value="automatic">{t('admin.automatic_approval', 'Automatic')}</option>
                  <option value="manual">{t('admin.manual_approval', 'Manual')}</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="edit-status">
                  {t('admin.status', 'Status')}
                </label>
                <select
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="edit-status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="active">{t('admin.status_active', 'Active')}</option>
                  <option value="inactive">{t('admin.status_inactive', 'Inactive')}</option>
                </select>
              </div>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded mr-2"
                >
                  {t('admin.cancel', 'Cancel')}
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                  {t('admin.update', 'Update')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ServiceManagement;
