import React, { useState } from 'react';
import { useEvents } from '../../context/EventContext';
import '../../styles/admin-stalls.css';

function AdminStalls() {
  const { stallTypes, updateStallType, addStallType, toggleStallAvailability, getStallAvailableCapacity } = useEvents();
  const [editingStall, setEditingStall] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleEdit = (stall) => {
    setEditingStall(stall);
    setShowAddForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const stallData = {
      id: editingStall?.id || Date.now(),
      name: formData.get('name'),
      description: formData.get('description'),
      icon: formData.get('icon'),
      color: formData.get('color'),
      basePrice: parseInt(formData.get('basePrice')),
      sizes: formData.get('sizes').split(',').map(size => size.trim()),
      features: formData.get('features').split(',').map(feature => feature.trim()),
      capacity: parseInt(formData.get('capacity')),
      available: editingStall ? editingStall.available : true
    };

    if (editingStall) {
      updateStallType(stallData);
    } else {
      addStallType(stallData);
    }

    setShowAddForm(false);
    setEditingStall(null);
  };

  // Helper to get available capacity for display
  const getAvailableCapacityDisplay = (stall) => {
    if (!stall || !stall.capacity) return 'Not specified';
    
    const available = stall.availableCapacity !== undefined 
      ? stall.availableCapacity 
      : getStallAvailableCapacity(stall.id);
      
    return `${available}/${stall.capacity}`;
  };

  return (
    <div className="admin-stalls">
      <div className="stalls-header">
        <h1>Stall Types Management</h1>
        <button className="add-stall-btn" onClick={() => setShowAddForm(true)}>
          <i className="fas fa-plus"></i>
          Add New Stall Type
        </button>
      </div>

      <div className="stalls-grid">
        {stallTypes.map(stall => (
          <div key={stall.id} className={`stall-card ${!stall.available ? 'unavailable' : ''}`}>
            <div className="stall-header" style={{ background: stall.color || '#4361ee' }}>
              <div className="stall-title">
                <i className={`${stall.icon || 'fas fa-store'}`}></i>
                <h2>{stall.name}</h2>
              </div>
              <div className="stall-actions">
                <button className="edit-btn" onClick={() => handleEdit(stall)} title="Edit">
                  <i className="fas fa-edit"></i>
                </button>
                <button 
                  className={`toggle-btn ${stall.available ? 'available' : 'unavailable'}`}
                  onClick={() => toggleStallAvailability(stall.id)}
                  title={stall.available ? 'Disable' : 'Enable'}
                >
                  <i className={`fas fa-${stall.available ? 'check' : 'ban'}`}></i>
                </button>
              </div>
            </div>
            <div className="stall-content">
              <p className="description">{stall.description}</p>
              
              <div className="stall-details">
                <div className="detail-item">
                  <h3>Available Sizes</h3>
                  <div className="sizes-list">
                    {stall.sizes.map(size => (
                      <span key={size} className="size-badge">{size}</span>
                    ))}
                  </div>
                </div>
                
                <div className="detail-item">
                  <h3>Base Price</h3>
                  <p className="price">₹{stall.basePrice}</p>
                </div>

                <div className="detail-item">
                  <h3>Capacity</h3>
                  <p className="capacity">Available: {getAvailableCapacityDisplay(stall)}</p>
                </div>

                <div className="detail-item">
                  <h3>Features</h3>
                  <ul className="features-list">
                    {stall.features.map(feature => (
                      <li key={feature}>
                        <i className="fas fa-check"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAddForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingStall ? 'Edit Stall Type' : 'Add New Stall Type'}</h2>
              <button className="close-btn" onClick={() => {
                setShowAddForm(false);
                setEditingStall(null);
              }}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="stall-form">
              <div className="form-group">
                <label>Stall Name</label>
                <input 
                  type="text" 
                  name="name"
                  defaultValue={editingStall?.name}
                  required
                  placeholder="e.g., Food Stalls"
                />
              </div>
              
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  name="description"
                  defaultValue={editingStall?.description}
                  required
                  placeholder="Perfect for food vendors, snacks, beverages, and culinary experiences"
                  rows="3"
                ></textarea>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Icon Class</label>
                  <input 
                    type="text" 
                    name="icon"
                    defaultValue={editingStall?.icon || 'fas fa-store'}
                    placeholder="fas fa-store"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Color</label>
                  <input 
                    type="color" 
                    name="color"
                    defaultValue={editingStall?.color || '#4361ee'}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Base Price (₹)</label>
                  <input 
                    type="number" 
                    name="basePrice"
                    defaultValue={editingStall?.basePrice}
                    required
                    min="0"
                    placeholder="1000"
                  />
                </div>

                <div className="form-group">
                  <label>Capacity</label>
                  <input 
                    type="number" 
                    name="capacity"
                    defaultValue={editingStall?.capacity || 10}
                    required
                    min="1"
                    placeholder="10"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Available Sizes (comma-separated)</label>
                <input 
                  type="text" 
                  name="sizes"
                  defaultValue={editingStall?.sizes?.join(', ') || '10x10, 15x15, 20x20'}
                  required
                  placeholder="10x10, 15x15, 20x20"
                />
              </div>

              <div className="form-group">
                <label>Features (comma-separated)</label>
                <input 
                  type="text" 
                  name="features"
                  defaultValue={editingStall?.features?.join(', ') || 'Power supply, Water connection, Storage space'}
                  required
                  placeholder="Power supply, Water connection, Storage space"
                />
              </div>

              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => {
                  setShowAddForm(false);
                  setEditingStall(null);
                }}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  {editingStall ? 'Update Stall Type' : 'Add Stall Type'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminStalls; 