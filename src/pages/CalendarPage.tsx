import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Plus, Filter, Download, Upload, Calendar as CalendarIcon, X } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';

interface Event {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: 'class' | 'work' | 'study' | 'custom';
  location?: string;
  description?: string;
  
  backgroundColor?: string;
  borderColor?: string;
}

const CalendarPage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedView, setSelectedView] = useState<'timeGridWeek' | 'dayGridMonth'>('timeGridWeek');
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [newEvent, setNewEvent] = useState<Partial<Event>>({
    title: '',
    type: 'class',
    backgroundColor: '#1E4D2B',
    borderColor: '#1E4D2B'
  });

  const eventColors = {
    class: '#1E4D2B',
    work: '#FFB100',
    study: '#0A2463',
    custom: '#6366F1'
  };

  const handleDateSelect = (selectInfo: any) => {
    setNewEvent({
      ...newEvent,
      start: selectInfo.start,
      end: selectInfo.end
    });
    setShowEventModal(true);
  };

  const handleEventClick = (clickInfo: any) => {
    setSelectedEvent({
      id: clickInfo.event.id,
      title: clickInfo.event.title,
      start: clickInfo.event.start,
      end: clickInfo.event.end,
      type: clickInfo.event.extendedProps.type,
      location: clickInfo.event.extendedProps.location,
      description: clickInfo.event.extendedProps.description,
      backgroundColor: clickInfo.event.backgroundColor,
      borderColor: clickInfo.event.borderColor
    });
    setShowEventModal(true);
  };

  const handleEventDrop = (dropInfo: any) => {
    const updatedEvents = events.map(event => 
      event.id === dropInfo.event.id 
        ? {
            ...event,
            start: dropInfo.event.start,
            end: dropInfo.event.end
          }
        : event
    );
    setEvents(updatedEvents);
  };

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (selectedEvent) {
      // Update existing event
      setEvents(events.map(event => 
        event.id === selectedEvent.id 
          ? { ...selectedEvent, ...newEvent }
          : event
      ));
    } else {
      // Create new event
      setEvents([...events, {
        ...newEvent,
        id: crypto.randomUUID(),
        type: newEvent.type || 'custom',
        start: newEvent.start!,
        end: newEvent.end!
      } as Event]);
    }
    
    handleCloseModal();
  };

  const handleCloseModal = () => {
    setShowEventModal(false);
    setSelectedEvent(null);
    setNewEvent({
      title: '',
      type: 'class',
      backgroundColor: '#1E4D2B',
      borderColor: '#1E4D2B'
    });
  };

  const handleDeleteEvent = () => {
    if (selectedEvent) {
      setEvents(events.filter(event => event.id !== selectedEvent.id));
      handleCloseModal();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Academic Calendar</h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage your classes, work shifts, and study sessions
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              leftIcon={<Filter size={18} />}
              onClick={() => {}}
            >
              Filter
            </Button>
            <Button
              variant="outline"
              leftIcon={<Download size={18} />}
              onClick={() => {}}
            >
              Export
            </Button>
            <Button
              variant="outline"
              leftIcon={<Upload size={18} />}
              onClick={() => {}}
            >
              Import
            </Button>
            <Button
              variant="primary"
              leftIcon={<Plus size={18} />}
              onClick={() => setShowEventModal(true)}
            >
              Add Event
            </Button>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Button
            variant={selectedView === 'timeGridWeek' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedView('timeGridWeek')}
          >
            Week
          </Button>
          <Button
            variant={selectedView === 'dayGridMonth' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedView('dayGridMonth')}
          >
            Month
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView={selectedView}
          headerToolbar={false}
          editable={true}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          weekends={true}
          events={events}
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventDrop={handleEventDrop}
          height="auto"
          allDaySlot={false}
          slotMinTime="07:00:00"
          slotMaxTime="22:00:00"
        />
      </Card>

      {/* Event Modal */}
      {showEventModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                {selectedEvent ? 'Edit Event' : 'Add New Event'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEventSubmit} className="space-y-4">
              <Input
                label="Event Title"
                value={selectedEvent?.title || newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                required
                fullWidth
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Type
                </label>
                <select
                  value={selectedEvent?.type || newEvent.type}
                  onChange={(e) => {
                    const type = e.target.value as Event['type'];
                    setNewEvent({
                      ...newEvent,
                      type,
                      backgroundColor: eventColors[type],
                      borderColor: eventColors[type]
                    });
                  }}
                  className="w-full p-2 border border-gray-300 rounded-md"
                >
                  <option value="class">Class</option>
                  <option value="work">Work</option>
                  <option value="study">Study</option>
                  <option value="custom">Custom</option>
                </select>
              </div>

              {(selectedEvent?.type === 'custom' || newEvent.type === 'custom') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Custom Color
                  </label>
                  <input
                    type="color"
                    value={selectedEvent?.backgroundColor || newEvent.backgroundColor}
                    onChange={(e) => setNewEvent({
                      ...newEvent,
                      backgroundColor: e.target.value,
                      borderColor: e.target.value
                    })}
                    className="w-full h-10 p-1 rounded-md"
                  />
                </div>
              )}

              <Input
                label="Location (Optional)"
                value={selectedEvent?.location || newEvent.location || ''}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                fullWidth
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description (Optional)
                </label>
                <textarea
                  value={selectedEvent?.description || newEvent.description || ''}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md"
                  rows={3}
                />
              </div>

              <div className="flex justify-between pt-4">
                {selectedEvent && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleDeleteEvent}
                    className="!bg-red-50 !text-red-600 !border-red-200 hover:!bg-red-100"
                  >
                    Delete
                  </Button>
                )}
                <div className="flex gap-2 ml-auto">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCloseModal}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="primary"
                  >
                    {selectedEvent ? 'Update' : 'Add'} Event
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Event type indicators */}
      <div className="mt-4 flex gap-4">
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-primary mr-2"></div>
          <span className="text-sm text-gray-600">Classes</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-accent mr-2"></div>
          <span className="text-sm text-gray-600">Work Shifts</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-secondary mr-2"></div>
          <span className="text-sm text-gray-600">Study Sessions</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 rounded-full bg-[#6366F1] mr-2"></div>
          <span className="text-sm text-gray-600">Custom Events</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;