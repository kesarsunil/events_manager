import React, { useState } from 'react';
import { useEvents } from '../../context/EventContext';
import EventForm from '../../components/EventForm';
import '../../styles/admin-bookings.css';

function AdminBookings() {
  const { bookingRequests, updateBookingStatus, getStallAvailableCapacity, stallTypes } = useEvents();
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showEventForm, setShowEventForm] = useState(false);

  const statuses = [
    { value: 'all', label: 'All Bookings' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const filteredBookings = bookingRequests.filter(booking => {
    const matchesStatus = selectedStatus === 'all' || booking?.status === selectedStatus;
    const matchesSearch = (
      (booking?.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (booking?.userName?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (booking?.department?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = (requestId, newStatus) => {
    // Check if we're about to approve and if there's capacity
    if (newStatus === 'approved') {
      const booking = bookingRequests.find(b => b.requestId === requestId);
      if (booking) {
        const availableCapacity = getStallAvailableCapacity(booking.stallType);
        if (availableCapacity <= 0) {
          alert("Cannot approve booking: No available capacity for this stall type!");
          return;
        }
      }
    }
    
    updateBookingStatus(requestId, newStatus);
  };

  const handleImageClick = (imageUrl, e) => {
    e.stopPropagation();
    setSelectedImage(imageUrl);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
  };

  const closeDetailsModal = () => {
    setSelectedBooking(null);
  };

  const openEventForm = () => {
    setShowEventForm(true);
  };

  const closeEventForm = () => {
    setShowEventForm(false);
  };
  
  // Helper function to get stall information
  const getStallInfo = (stallId) => {
    const stall = stallTypes.find(s => s.id === stallId);
    if (!stall) return { name: 'Unknown', availableCapacity: 0 };
    
    const availableCapacity = getStallAvailableCapacity(stallId);
    return {
      name: stall.name,
      availableCapacity
    };
  };

  return (
    <div className="admin-bookings">
      {/* Image Modal */}
      {selectedImage && (
        <div className="image-modal" onClick={closeImageModal}>
          <div className="modal-content">
            <span className="close-button" onClick={closeImageModal}>&times;</span>
            <img src={selectedImage} alt="Payment Screenshot" />
          </div>
        </div>
      )}

      {/* Event Form Modal */}
      {showEventForm && (
        <div className="event-form-modal" onClick={closeEventForm}>
          <div className="modal-content event-form-content" onClick={e => e.stopPropagation()}>
            <span className="close-button" onClick={closeEventForm}>&times;</span>
            <EventForm isAdmin={true} onSuccess={closeEventForm} />
          </div>
        </div>
      )}

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="booking-details-modal" onClick={closeDetailsModal}>
          <div className="modal-content details-content" onClick={e => e.stopPropagation()}>
            <span className="close-button" onClick={closeDetailsModal}>&times;</span>
            <div className="details-header">
              <h2>{selectedBooking.title || 'Untitled Booking'}</h2>
              <span className={`status-badge ${selectedBooking.status || 'pending'}`}>
                {selectedBooking.status || 'pending'}
              </span>
            </div>
            
            <div className="details-grid">
              <div className="details-section">
                <h3>Event Information</h3>
                <div className="detail-item">
                  <span>Event Title:</span>
                  <span>{selectedBooking.eventTitle || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span>Department:</span>
                  <span>{(selectedBooking.department || 'N/A').toUpperCase()}</span>
                </div>
              </div>

              <div className="details-section">
                <h3>Stall Information</h3>
                <div className="detail-item">
                  <span>Stall Type:</span>
                  <span>{getStallInfo(selectedBooking.stallType).name || selectedBooking.stallType || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span>Available Capacity:</span>
                  <span className={getStallInfo(selectedBooking.stallType).availableCapacity <= 0 ? 'capacity-warning' : ''}>
                    {getStallInfo(selectedBooking.stallType).availableCapacity} slot(s)
                  </span>
                </div>
                <div className="detail-item">
                  <span>Business Type:</span>
                  <span>{selectedBooking.businessType || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span>Start Date:</span>
                  <span>{selectedBooking.startDate ? new Date(selectedBooking.startDate).toLocaleDateString() : 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span>End Date:</span>
                  <span>{selectedBooking.endDate ? new Date(selectedBooking.endDate).toLocaleDateString() : 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span>Requirements:</span>
                  <span>{selectedBooking.requirements || 'None specified'}</span>
                </div>
              </div>

              <div className="details-section">
                <h3>User Information</h3>
                <div className="detail-item">
                  <span>Name:</span>
                  <span>{selectedBooking.userName || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span>Email:</span>
                  <span>{selectedBooking.userEmail || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span>Phone:</span>
                  <span>{selectedBooking.userPhone || 'N/A'}</span>
                </div>
              </div>

              <div className="details-section">
                <h3>Payment Details</h3>
                <div className="detail-item">
                  <span>Transaction ID:</span>
                  <span>{selectedBooking.transactionId || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span>Amount:</span>
                  <span>₹{selectedBooking.amount || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span>Payment Date:</span>
                  <span>{selectedBooking.paymentDate ? new Date(selectedBooking.paymentDate).toLocaleDateString() : 'N/A'}</span>
                </div>
                {selectedBooking.paymentScreenshot && (
                  <div className="detail-item screenshot-item">
                    <span>Payment Screenshot:</span>
                    <button 
                      className="view-screenshot-btn"
                      onClick={(e) => handleImageClick(selectedBooking.paymentScreenshot, e)}
                    >
                      <i className="fas fa-image"></i>
                      View Screenshot
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="details-actions">
              {selectedBooking.status === 'pending' ? (
                <>
                  <button
                    className="action-btn approve"
                    onClick={() => handleStatusChange(selectedBooking.requestId, 'approved')}
                    disabled={getStallInfo(selectedBooking.stallType).availableCapacity <= 0}
                    title={getStallInfo(selectedBooking.stallType).availableCapacity <= 0 ? 
                          "No available capacity for this stall type" : 
                          "Approve booking (will reduce available capacity)"}
                  >
                    <i className="fas fa-check"></i>
                    Approve Booking
                    {getStallInfo(selectedBooking.stallType).availableCapacity > 0 && (
                      <small className="capacity-note">Will reduce capacity by 1</small>
                    )}
                  </button>
                  <button
                    className="action-btn reject"
                    onClick={() => handleStatusChange(selectedBooking.requestId, 'rejected')}
                  >
                    <i className="fas fa-times"></i>
                    Reject Booking
                  </button>
                </>
              ) : (
                <button
                  className="action-btn reset"
                  onClick={() => handleStatusChange(selectedBooking.requestId, 'pending')}
                >
                  <i className="fas fa-undo"></i>
                  Reset Status
                </button>
              )}
            </div>
            
            {getStallInfo(selectedBooking.stallType).availableCapacity <= 0 && selectedBooking.status === 'pending' && (
              <div className="capacity-alert">
                <i className="fas fa-exclamation-triangle"></i>
                <p>Cannot approve: No available capacity for this stall type!</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="bookings-header">
        <div className="header-top">
          <h1>Stall Bookings Management</h1>
          <button className="add-event-btn" onClick={openEventForm}>
            <i className="fas fa-plus"></i>
            Add New Event
          </button>
        </div>
        <div className="header-actions">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search bookings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="status-filter">
            {statuses.map(status => (
              <button
                key={status.value}
                className={`filter-btn ${selectedStatus === status.value ? 'active' : ''}`}
                onClick={() => setSelectedStatus(status.value)}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bookings-table">
        <div className="table-header">
          <div className="col-large">Event Details</div>
          <div className="col">Department</div>
          <div className="col">Stall Type</div>
          <div className="col">Requested By</div>
          <div className="col">Date</div>
          <div className="col">Status</div>
          <div className="col">Actions</div>
        </div>

        {filteredBookings.length > 0 ? (
          <div className="table-body">
            {filteredBookings.map(booking => (
              <div key={booking.requestId} className="table-row">
                <div className="col-large">
                  <strong>{booking.eventTitle || 'Untitled Event'}</strong>
                  <p>{booking.startDate ? new Date(booking.startDate).toLocaleDateString() : 'Date TBD'}</p>
                </div>
                <div className="col">{(booking.department || 'N/A').toUpperCase()}</div>
                <div className="col stall-col">
                  <span>{getStallInfo(booking.stallType).name || booking.stallType || 'N/A'}</span>
                  {booking.status === 'pending' && (
                    <span className={`capacity-marker ${getStallInfo(booking.stallType).availableCapacity <= 0 ? 'no-capacity' : ''}`}>
                      Capacity: {getStallInfo(booking.stallType).availableCapacity}
                    </span>
                  )}
                </div>
                <div className="col">{booking.userName || 'N/A'}</div>
                <div className="col">{booking.date ? new Date(booking.date).toLocaleDateString() : 'N/A'}</div>
                <div className="col">
                  <span className={`status-badge ${booking.status}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="col actions-col">
                  <button
                    className="view-btn"
                    onClick={() => handleViewDetails(booking)}
                  >
                    <i className="fas fa-eye"></i>
                  </button>
                  {booking.status === 'pending' && (
                    <>
                      <button
                        className="approve-btn"
                        onClick={() => handleStatusChange(booking.requestId, 'approved')}
                        disabled={getStallInfo(booking.stallType).availableCapacity <= 0}
                        title={getStallInfo(booking.stallType).availableCapacity <= 0 ? 
                              "No available capacity for this stall type" : 
                              "Approve booking"}
                      >
                        <i className="fas fa-check"></i>
                      </button>
                      <button
                        className="reject-btn"
                        onClick={() => handleStatusChange(booking.requestId, 'rejected')}
                      >
                        <i className="fas fa-times"></i>
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <i className="fas fa-inbox"></i>
            <p>No bookings found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminBookings; 