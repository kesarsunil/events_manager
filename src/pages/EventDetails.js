import React from 'react';
import { useParams } from 'react-router-dom';

function EventDetails() {
  const { id } = useParams();
  
  return (
    <div className="container">
      <h1>Event Details</h1>
      <p>Details for event #{id}</p>
    </div>
  );
}

export default EventDetails;
