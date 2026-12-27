import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import TimelineEmptyState from '../components/timeline/TimelineEmptyState';
import TimelineEventDetails from '../components/timeline/TimelineEventDetails';
import TimelineEventList from '../components/timeline/TimelineEventList';
import TimelineFilters from '../components/timeline/TimelineFilters';
import TimelineMetrics from '../components/timeline/TimelineMetrics';
import TimelinePatientHeader from '../components/timeline/TimelinePatientHeader';
import TimelineScopeNote from '../components/timeline/TimelineScopeNote';
import TimelineEvidenceSummary from '../components/timeline/TimelineEvidenceSummary';
import { defaultCopilotPatientId, getCopilotData } from '../data/copilot';
import { patients } from '../data/patients';
import { getTimelineEvents } from '../data/timeline';

export default function ClinicalTimeline() {
  const { id } = useParams();
  const navigate = useNavigate();
  const patientId = id ?? defaultCopilotPatientId;
  const patient = patients.find((record) => record.id === patientId);

  if (!patient) {
    return (
      <TimelineEmptyState
        title="Patient not found"
        description={`No directory record matches ${patientId}. Timeline data was not loaded.`}
      >
        <Link to="/patients" className="mt-4 inline-flex rounded bg-primary px-4 py-2 font-label text-label-md text-on-primary hover:opacity-90">
          Return to Patient Directory
        </Link>
      </TimelineEmptyState>
    );
  }

  return (
    <TimelineWorkspace
      key={patient.id}
      patient={patient}
      onPatientChange={(nextId) => navigate(`/timeline/${nextId}`)}
    />
  );
}

function TimelineWorkspace({ patient, onPatientChange }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeDate, setActiveDate] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedEventId, setSelectedEventId] = useState('');
  const [selectedCitationId, setSelectedCitationId] = useState('');
  const data = getCopilotData(patient.id);
  const events = useMemo(() => getTimelineEvents(patient.id), [patient.id]);

  const categories = useMemo(
    () => [...new Set(events.map((event) => event.category))],
    [events],
  );
  const dateOptions = useMemo(() => {
    const years = [...new Set(events.map((event) => event.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
    return [
      { value: 'all', label: 'All dates' },
      { value: 'last-7-days', label: 'Last 7 days' },
      ...years.map((year) => ({
        value: `year-${year}`,
        label: events.filter((event) => event.date.startsWith(year)).every((event) => event.datePrecision === 'year')
          ? `${year} · year only`
          : year,
      })),
    ];
  }, [events]);

  const filteredEvents = useMemo(() => events.filter((event) => {
    if (activeCategory !== 'all' && event.category !== activeCategory) return false;

    if (activeDate === 'last-7-days') {
      if (event.datePrecision !== 'day') return false;
      const eventDate = new Date(`${event.date.slice(0, 10)}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const firstDay = new Date(today);
      firstDay.setDate(today.getDate() - 6);
      if (eventDate < firstDay || eventDate > today) return false;
    } else if (activeDate.startsWith('year-') && !event.date.startsWith(activeDate.slice(5))) {
      return false;
    }

    const query = search.trim().toLocaleLowerCase();
    if (query) {
      const searchableText = [
        event.title,
        event.description,
        event.detail,
        event.category,
        event.dateLabel,
        ...event.sourceRefs.map((reference) => `${reference.label} ${reference.documentTitle} ${reference.sectionHeading}`),
      ].filter(Boolean).join(' ').toLocaleLowerCase();
      if (!searchableText.includes(query)) return false;
    }

    return true;
  }), [events, activeCategory, activeDate, search]);

  const selectedEvent = filteredEvents.find((event) => event.id === selectedEventId) ?? filteredEvents[0] ?? null;
  const activeCitationId = selectedEvent?.sourceRefs.some((reference) => reference.id === selectedCitationId)
    ? selectedCitationId
    : selectedEvent?.sourceRefs[0]?.id ?? '';
  const uniqueReferences = new Set(events.flatMap((event) => event.sourceRefs.map((reference) => reference.id)));
  const yearOnlyCount = events.filter((event) => event.datePrecision === 'year').length;
  const years = events.map((event) => Number(event.date.slice(0, 4))).filter(Number.isFinite);
  const latestDateLabel = events[0]?.dateLabel ?? 'Not available';
  const dateCoverage = years.length ? `${Math.min(...years)}–${latestDateLabel}` : 'Not available';
  const metrics = [
    { label: 'Available timeline entries', value: events.length, detail: events.length ? 'Source-linked demo entries' : 'No entries supplied' },
    { label: 'Source documents', value: data?.documents.length ?? 0, detail: data?.documents.length ? 'Fictional sample records' : 'No source documents' },
    { label: 'Event categories', value: categories.length, detail: categories.length ? 'Present in this patient sample' : 'No categories available' },
    { label: 'Date coverage', value: dateCoverage, detail: 'Source-provided date precision' },
  ];
  const hasFilters = activeCategory !== 'all' || activeDate !== 'all' || search.length > 0;

  const resetFilters = () => {
    setActiveCategory('all');
    setActiveDate('all');
    setSearch('');
  };

  const selectEvent = (eventId) => {
    const event = events.find((item) => item.id === eventId);
    setSelectedEventId(eventId);
    setSelectedCitationId(event?.sourceRefs[0]?.id ?? '');
  };

  const selectSource = (eventId, citationId) => {
    setSelectedEventId(eventId);
    setSelectedCitationId(citationId);
  };

  return (
    <div className="space-y-gutter-lg">
      <TimelinePatientHeader patient={patient} patients={patients} onPatientChange={onPatientChange} />
      <TimelineMetrics metrics={metrics} />
      <TimelineScopeNote hasSourceRecords={events.length > 0} />

      <TimelineFilters
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        dateOptions={dateOptions}
        activeDate={activeDate}
        onDateChange={setActiveDate}
        search={search}
        onSearchChange={setSearch}
        onReset={resetFilters}
        hasFilters={hasFilters}
      />

      {events.length === 0 && (
        <TimelineEmptyState
          title="No timeline data available"
          description={`No patient-specific timeline events or Copilot source documents are supplied for ${patient.name} (${patient.id}). This does not imply the absence of clinical history.`}
        />
      )}

      {events.length > 0 && (
        <section aria-label="Chronological timeline and event details" className="grid min-w-0 items-start gap-gutter-lg xl:grid-cols-12">
          <div className="min-w-0 xl:col-span-7">
            <TimelineEventList
              events={filteredEvents}
              selectedEventId={selectedEvent?.id}
              selectedCitationId={activeCitationId}
              onSelectEvent={selectEvent}
              onSelectSource={selectSource}
              onResetFilters={resetFilters}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-gutter-lg xl:col-span-5">
            <TimelineEventDetails
              key={selectedEvent?.id ?? 'no-selected-event'}
              event={selectedEvent}
              selectedCitationId={activeCitationId}
              onCitationSelect={setSelectedCitationId}
            />
            <TimelineEvidenceSummary
              documentCount={data?.documents.length ?? 0}
              referenceCount={uniqueReferences.size}
              yearOnlyCount={yearOnlyCount}
              hasRecords={events.length > 0}
            />
          </div>
        </section>
      )}
    </div>
  );
}
