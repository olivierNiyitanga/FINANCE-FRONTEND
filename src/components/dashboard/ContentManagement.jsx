import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

function ContentManagement() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [content, setContent] = useState([]);
  const [selectedContent, setSelectedContent] = useState(null);
  const [showAddContentModal, setShowAddContentModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'announcement',
    content: '',
    status: 'draft'
  });

  // Fetch content on component mount
  useEffect(() => {
    const fetchContent = async () => {
      try {
        // TODO: Replace with actual API call
        // Simulated API response
        const mockContent = [
          { 
            id: 1, 
            title: 'Welcome to the New Semester', 
            type: 'announcement',
            content: 'Welcome to the new academic semester! We are excited to have you back on campus. Please ensure all tuition payments are made by the end of the first week.',
            status: 'published',
            author: 'Admin',
            createdAt: '2025-05-15',
            updatedAt: '2025-05-15'
          },
          { 
            id: 2, 
            title: 'Library Hours Update', 
            type: 'notice',
            content: 'Please note that the library will now be open from 8:00 AM to 10:00 PM on weekdays, and 9:00 AM to 5:00 PM on weekends.',
            status: 'published',
            author: 'Librarian',
            createdAt: '2025-05-20',
            updatedAt: '2025-05-21'
          },
          { 
            id: 3, 
            title: 'Payment Deadline Extension', 
            type: 'announcement',
            content: 'Due to technical issues with the payment system, the deadline for tuition payments has been extended by one week.',
            status: 'published',
            author: 'Finance Office',
            createdAt: '2025-05-25',
            updatedAt: '2025-05-25'
          },
          { 
            id: 4, 
            title: 'Upcoming System Maintenance', 
            type: 'notice',
            content: 'The system will be undergoing maintenance this weekend. Services may be unavailable from Saturday 10:00 PM to Sunday 2:00 AM.',
            status: 'draft',
            author: 'IT Department',
            createdAt: '2025-06-01',
            updatedAt: '2025-06-01'
          },
        ];
        
        setTimeout(() => {
          setContent(mockContent);
          setLoading(false);
        }, 800); // Simulate network delay
      } catch (err) {
        console.error('Error fetching content:', err);
        setError('Failed to load content. Please try again later.');
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddContent = (e) => {
    e.preventDefault();
    
    // TODO: Replace with actual API call to create content
    const newContent = {
      id: content.length + 1,
      ...formData,
      author: 'Admin',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };
    
    setContent([...content, newContent]);
    setShowAddContentModal(false);
    setFormData({
      title: '',
      type: 'announcement',
      content: '',
      status: 'draft'
    });
  };

  const handleEditContent = (item) => {
    setSelectedContent(item);
    setFormData({
      title: item.title,
      type: item.type,
      content: item.content,
      status: item.status
    });
  };

  const handleUpdateContent = (e) => {
    e.preventDefault();
    
    // TODO: Replace with actual API call to update content
    const updatedContent = content.map(item => 
      item.id === selectedContent.id ? { 
        ...item, 
        ...formData,
        updatedAt: new Date().toISOString().split('T')[0]
      } : item
    );
    
    setContent(updatedContent);
    setSelectedContent(null);
  };

  const handleDeleteContent = (contentId) => {
    // TODO: Replace with actual API call to delete content
    const updatedContent = content.filter(item => item.id !== contentId);
    setContent(updatedContent);
  };

  const handlePublishContent = (contentId) => {
    // TODO: Replace with actual API call to publish content
    const updatedContent = content.map(item => 
      item.id === contentId ? { 
        ...item, 
        status: 'published',
        updatedAt: new Date().toISOString().split('T')[0]
      } : item
    );
    
    setContent(updatedContent);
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
        <h2 className="text-xl font-semibold">{t('admin.content_management', 'Content Management')}</h2>
        <button 
          onClick={() => setShowAddContentModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          {t('admin.add_content', 'Add Content')}
        </button>
      </div>

      {/* Content Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">ID</th>
              <th className="py-3 px-6 text-left">Title</th>
              <th className="py-3 px-6 text-left">Type</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-left">Author</th>
              <th className="py-3 px-6 text-left">Updated</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm">
            {content.map(item => (
              <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="py-3 px-6 text-left">{item.id}</td>
                <td className="py-3 px-6 text-left">{item.title}</td>
                <td className="py-3 px-6 text-left">
                  <span className={`py-1 px-3 rounded-full text-xs ${
                    item.type === 'announcement' ? 'bg-blue-200 text-blue-800' : 'bg-yellow-200 text-yellow-800'
                  }`}>
                    {item.type}
                  </span>
                </td>
                <td className="py-3 px-6 text-left">
                  <span className={`py-1 px-3 rounded-full text-xs ${
                    item.status === 'published' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-800'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="py-3 px-6 text-left">{item.author}</td>
                <td className="py-3 px-6 text-left">{item.updatedAt}</td>
                <td className="py-3 px-6 text-center">
                  <div className="flex item-center justify-center">
                    <button 
                      onClick={() => handleEditContent(item)}
                      className="transform hover:text-blue-500 hover:scale-110 mr-3"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    </button>
                    {item.status === 'draft' && (
                      <button 
                        onClick={() => handlePublishContent(item.id)}
                        className="transform hover:text-green-500 hover:scale-110 mr-3"
                        title={t('admin.publish', 'Publish')}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                      </button>
                    )}
                    <button 
                      onClick={() => handleDeleteContent(item.id)}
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

      {/* Add Content Modal */}
      {showAddContentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full">
            <h3 className="text-xl font-semibold mb-4">{t('admin.add_new_content', 'Add New Content')}</h3>
            <form onSubmit={handleAddContent}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="title">
                  {t('admin.title', 'Title')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="type">
                  {t('admin.content_type', 'Content Type')}
                </label>
                <select
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                >
                  <option value="announcement">{t('admin.announcement', 'Announcement')}</option>
                  <option value="notice">{t('admin.notice', 'Notice')}</option>
                  <option value="news">{t('admin.news', 'News')}</option>
                  <option value="event">{t('admin.event', 'Event')}</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="content">
                  {t('admin.content', 'Content')}
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="content"
                  name="content"
                  rows="6"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                ></textarea>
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
                  <option value="draft">{t('admin.draft', 'Draft')}</option>
                  <option value="published">{t('admin.published', 'Published')}</option>
                </select>
              </div>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setShowAddContentModal(false)}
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

      {/* Edit Content Modal */}
      {selectedContent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-2xl w-full">
            <h3 className="text-xl font-semibold mb-4">{t('admin.edit_content', 'Edit Content')}</h3>
            <form onSubmit={handleUpdateContent}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="edit-title">
                  {t('admin.title', 'Title')}
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="edit-title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="edit-type">
                  {t('admin.content_type', 'Content Type')}
                </label>
                <select
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="edit-type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                >
                  <option value="announcement">{t('admin.announcement', 'Announcement')}</option>
                  <option value="notice">{t('admin.notice', 'Notice')}</option>
                  <option value="news">{t('admin.news', 'News')}</option>
                  <option value="event">{t('admin.event', 'Event')}</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="edit-content">
                  {t('admin.content', 'Content')}
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="edit-content"
                  name="content"
                  rows="6"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                ></textarea>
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
                  <option value="draft">{t('admin.draft', 'Draft')}</option>
                  <option value="published">{t('admin.published', 'Published')}</option>
                </select>
              </div>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedContent(null)}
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

export default ContentManagement;
