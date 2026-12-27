import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Activity, FileCheck2, ShieldCheck } from 'lucide-react';
import CopilotAlerts from '../components/copilot/CopilotAlerts';
import CopilotEmptyState from '../components/copilot/CopilotEmptyState';
import CopilotPatientHeader from '../components/copilot/CopilotPatientHeader';
import CopilotTimeline from '../components/copilot/CopilotTimeline';
import ClinicalQA from '../components/copilot/ClinicalQA';
import ClinicalSummary from '../components/copilot/ClinicalSummary';
import SourceDocumentViewer from '../components/copilot/SourceDocumentViewer';
import VerificationPanel from '../components/copilot/VerificationPanel';
import { getCopilotData, getFallbackCopilotData, defaultCopilotPatientId } from '../data/copilot';
import { recordCopilotQuery, recordSourceCitationOpened } from '../data/audit';
import { patients } from '../data/patients';

export default function AiClinicalCopilot() {
  const { id } = useParams();
  const navigate = useNavigate();
  const patientId = id ?? defaultCopilotPatientId;
  const patient = patients.find((record) => record.id === patientId);

  if (!patient) {
    return (
      <CopilotEmptyState
        title="Patient not found"
        description={`No directory record matches ${patientId}. Patient-specific Copilot context was not loaded.`}
      >
        <button
          type="button"
          onClick={() => navigate('/patients')}
          className="mt-4 rounded bg-primary px-4 py-2 font-label text-label-md text-on-primary hover:opacity-90"
        >
          Return to Patient Directory
        </button>
      </CopilotEmptyState>
    );
  }

  return <CopilotWorkspace key={patient.id} patient={patient} patients={patients} onPatientChange={(nextId) => navigate(`/copilot/${nextId}`)} />;
}

function CopilotWorkspace({ patient, patients: patientOptions, onPatientChange }) {
  const location = useLocation();
  const data = getCopilotData(patient.id) ?? getFallbackCopilotData();
  const [selectedDocumentId, setSelectedDocumentId] = useState(data.documents[0]?.id ?? '');
  const [selectedCitationId, setSelectedCitationId] = useState('');
  const [selectedSummarySectionId, setSelectedSummarySectionId] = useState(data.summary[0]?.id ?? '');
  const [uploadMessage, setUploadMessage] = useState('');

  useEffect(() => {
    const requestedCitationId = new URLSearchParams(location.search).get('citation');
    const requestedCitation = data.citations[requestedCitationId];
    setSelectedDocumentId(requestedCitation?.documentId ?? data.documents[0]?.id ?? '');
    setSelectedCitationId(requestedCitation ? requestedCitationId : '');
    setSelectedSummarySectionId(data.summary[0]?.id ?? '');
    setUploadMessage('');
  }, [patient.id, location.search, data.citations, data.documents, data.summary]);

  const selectCitation = (citationId) => {
    const citation = data.citations[citationId];
    if (!citation) return;
    setSelectedDocumentId(citation.documentId);
    setSelectedCitationId(citationId);
    recordSourceCitationOpened({ patientId: patient.id, citationId });
  };

  const selectDocument = (documentId) => {
    const document = data.documents.find((item) => item.id === documentId);
    setSelectedDocumentId(documentId);
    setSelectedCitationId(document?.sections[0]?.citationIds[0] ?? '');
  };

  return (
    <div className="space-y-gutter-lg">
      <CopilotPatientHeader
        patient={patient}
        patients={patientOptions}
        sourceCount={data.documents.length}
        onPatientChange={onPatientChange}
        onUploadClick={() => setUploadMessage('File uploads are disabled in this frontend demo.')}
        uploadMessage={uploadMessage}
      />

      <section aria-label="Demo evidence pipeline" className="grid gap-3 rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex items-center gap-3 rounded-md border border-outline-variant bg-surface-container px-3 py-2.5">
          <img
            src="/images/neural-network.png"
            alt="Illustrative neural network graphic"
            className="h-9 w-9 shrink-0 rounded border border-secondary/40 object-cover"
          />
          <div className="min-w-0">
            <p className="font-label text-label-sm text-on-surface-variant">Evidence workspace</p>
            <p className="mt-0.5 truncate font-label text-label-md text-on-surface">Static demo view</p>
          </div>
        </div>
        <PipelineStep
          icon={Activity}
          label="Sample sources"
          value={data.documents.length ? `${data.documents.length} static documents` : 'No documents supplied'}
          tone={data.documents.length ? 'primary' : 'muted'}
        />
        <PipelineStep
          icon={FileCheck2}
          label="Reference mapping"
          value={data.verification.citationCount ? `${data.verification.citationCount} demo references` : 'Not run'}
          tone={data.verification.citationCount ? 'violet' : 'muted'}
        />
        <PipelineStep
          icon={ShieldCheck}
          label="Clinical verification"
          value="Not performed"
          tone="warning"
        />
      </section>

      <div className="grid min-w-0 gap-gutter-lg lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-5">
          <SourceDocumentViewer
            documents={data.documents}
            citations={data.citations}
            selectedDocumentId={selectedDocumentId}
            selectedCitationId={selectedCitationId}
            onDocumentSelect={selectDocument}
            onCitationClick={selectCitation}
          />
        </div>
        <div className="min-w-0 lg:col-span-7">
          <ClinicalSummary
            sections={data.summary}
            citations={data.citations}
            selectedSectionId={selectedSummarySectionId}
            onSectionSelect={setSelectedSummarySectionId}
            onCitationClick={selectCitation}
          />
        </div>
      </div>

      <div className="grid min-w-0 gap-gutter-lg lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <CopilotTimeline key={patient.id} events={data.timeline} citations={data.citations} onCitationClick={selectCitation} />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <CopilotAlerts key={patient.id} alerts={data.alerts} citations={data.citations} onCitationClick={selectCitation} />
        </div>
      </div>

      <div className="grid min-w-0 gap-gutter-lg lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <ClinicalQA
            key={`qa-${patient.id}`}
            questionExamples={data.questionExamples}
            answers={data.answers}
            initialQuestions={data.initialQuestions}
            citations={data.citations}
            onCitationClick={selectCitation}
            onQuerySubmitted={(question, response) => recordCopilotQuery({
              patientId: patient.id,
              question,
              questionExamples: data.questionExamples,
              response,
            })}
          />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <VerificationPanel verification={data.verification} />
        </div>
      </div>
    </div>
  );
}

function PipelineStep({ icon: Icon, label, value, tone }) {
  const toneStyles = {
    primary: 'text-primary bg-primary-container/50',
    violet: 'text-secondary bg-secondary/15',
    warning: 'text-warning bg-warning-container/50',
    muted: 'text-on-surface-variant bg-surface-container-high',
  };

  return (
    <div className="flex items-center gap-3 rounded-md border border-outline-variant bg-surface-container px-3 py-2.5">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${toneStyles[tone]}`}>
        <Icon size={16} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="font-label text-label-sm text-on-surface-variant">{label}</p>
        <p className="mt-0.5 truncate font-label text-label-md text-on-surface">{value}</p>
      </div>
    </div>
  );
}
