import { useState } from 'react';
import { MessageSquareText, Send } from 'lucide-react';
import CitationChip from '../../../components/shared/CitationChip';

export default function ClinicalQA({ questionExamples, answers, initialQuestions, citations, onCitationClick, onQuerySubmitted }) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState(initialQuestions);
  const [answerCount, setAnswerCount] = useState(initialQuestions.length);

  const submitQuestion = (event, submittedQuestion = question) => {
    event?.preventDefault();
    const trimmedQuestion = submittedQuestion.trim();
    if (!trimmedQuestion) return;

    const matchingAnswer = answers[trimmedQuestion]
      ?? Object.entries(answers).find(([knownQuestion]) => knownQuestion.toLocaleLowerCase() === trimmedQuestion.toLocaleLowerCase())?.[1];
    const response = matchingAnswer ?? {
      status: 'Not documented',
      answer: 'Not documented in the supplied sample documents.',
      citationIds: [],
    };
    onQuerySubmitted(trimmedQuestion, response);

    setMessages((current) => [
      ...current,
      {
        id: `question-${answerCount}`,
        question: trimmedQuestion,
        ...response,
      },
    ]);
    setAnswerCount((count) => count + 1);
    setQuestion('');
  };

  return (
    <section aria-labelledby="clinical-qa-title" className="rounded-lg border border-secondary/30 bg-surface-container">
      <header className="flex items-start justify-between gap-3 border-b border-outline-variant px-gutter-lg py-4">
        <div>
          <h2 id="clinical-qa-title" className="flex items-center gap-2 font-headline text-headline-md text-on-surface">
            <MessageSquareText size={17} className="text-secondary" aria-hidden="true" />
            Ask about the sample record
          </h2>
          <p className="mt-1 font-body text-body-sm text-on-surface-variant">Preset lookup only · no LLM or external service</p>
        </div>
        <span className="rounded-full border border-secondary/30 bg-secondary/10 px-2 py-1 font-label text-label-sm text-on-secondary-container">Demo Q&amp;A</span>
      </header>

      <div className="p-gutter-lg">
        <div className="mb-4 flex flex-wrap gap-2" aria-label="Example questions">
          {questionExamples.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => submitQuestion(undefined, example)}
              className="rounded-full border border-outline-variant bg-surface-container-low px-3 py-1.5 text-left font-body text-body-sm text-on-surface-variant transition-colors hover:border-secondary/50 hover:text-on-surface"
            >
              {example}
            </button>
          ))}
        </div>

        <form onSubmit={submitQuestion} className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="copilot-question" className="sr-only">Ask a question about the supplied sample documents</label>
          <input
            id="copilot-question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask a question about the supplied sample documents…"
            className="min-w-0 flex-1 rounded border border-outline-variant bg-surface-container-low px-3 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 outline-none focus:border-secondary"
          />
          <button
            type="submit"
            disabled={!question.trim()}
            className="inline-flex items-center justify-center gap-2 rounded bg-secondary px-4 py-2.5 font-label text-label-md text-on-secondary transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send size={14} aria-hidden="true" />
            Submit
          </button>
        </form>

        <div aria-live="polite" className="mt-4 space-y-3">
          {messages.length === 0 ? (
            <p className="rounded-md border border-outline-variant bg-surface-container-low p-3 font-body text-body-sm text-on-surface-variant">
              Choose a sample question or enter your own. Questions without a matching preset response return “Not documented.”
            </p>
          ) : messages.map((message) => (
            <article key={message.id} className="rounded-md border border-outline-variant bg-surface-container-low p-3">
              <p className="font-label text-label-md text-on-surface">{message.question}</p>
              <p className="mt-2 font-body text-body-sm leading-6 text-on-surface-variant">{message.answer}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2 py-0.5 font-label text-label-sm ${
                  message.status === 'Not documented'
                    ? 'bg-warning-container text-on-warning-container'
                    : 'bg-primary-container text-on-primary-container'
                }`}>
                  {message.status}
                </span>
                {message.citationIds.map((citationId) => (
                  <CitationChip key={citationId} citation={citations[citationId]} onClick={() => onCitationClick(citationId)} />
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 font-body text-body-sm leading-5 text-on-surface-variant">
          Responses are predefined demonstration text. They are not generated clinical advice.
        </p>
      </div>
    </section>
  );
}
