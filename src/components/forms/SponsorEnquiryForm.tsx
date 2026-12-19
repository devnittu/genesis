import { useId, useState, type FormEvent } from 'react';
import { AlertTriangle, CheckCircle2, Copy, Loader2, Send, ServerOff } from 'lucide-react';
import {
  getConfiguredSponsorEndpoint,
  submitSponsorEnquiry,
  type SponsorEnquiryPayload,
  type SponsorSubmitResult,
} from '../../services/sponsorApi';
import { EVENT_INFO } from '../../data/eventData';

type FieldErrors = Partial<Record<keyof SponsorEnquiryPayload, string>>;

const INTEREST_OPTIONS = [
  'Title / Zenith Patron',
  'Meridian Track Partner',
  'Prize Pool / Special Award Sponsor',
  'Developer Tools / Cloud Credits',
  'Community Ally / Mentorship',
];

const INITIAL_VALUES: SponsorEnquiryPayload = {
  organisation: '',
  contactName: '',
  email: '',
  phone: '',
  interest: INTEREST_OPTIONS[0],
  message: '',
};

export function validateSponsorEnquiry(values: SponsorEnquiryPayload): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.organisation.trim() || values.organisation.trim().length < 2) {
    errors.organisation = 'Please enter your organisation or company name.';
  }
  if (!values.contactName.trim() || values.contactName.trim().length < 2) {
    errors.contactName = 'Please enter a contact person name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid work or contact email address.';
  }
  const phoneDigits = values.phone.replace(/[^\d+]/g, '');
  if (!phoneDigits || phoneDigits.length < 7 || phoneDigits.length > 16) {
    errors.phone = 'Please enter a valid phone number (7–16 digits).';
  }
  if (!values.interest.trim()) {
    errors.interest = 'Please select a sponsorship interest.';
  }
  if (!values.message.trim() || values.message.trim().length < 12) {
    errors.message = 'Please add a short message (at least 12 characters).';
  }

  return errors;
}

interface SponsorEnquiryFormProps {
  endpointOverride?: string | null;
  fetchImpl?: typeof fetch;
}

export function SponsorEnquiryForm({ endpointOverride, fetchImpl }: SponsorEnquiryFormProps) {
  const baseId = useId();
  const [values, setValues] = useState<SponsorEnquiryPayload>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SponsorSubmitResult | null>(null);
  const [copied, setCopied] = useState(false);

  const activeEndpoint =
    endpointOverride !== undefined ? endpointOverride : getConfiguredSponsorEndpoint();

  const updateField = <K extends keyof SponsorEnquiryPayload>(
    key: K,
    value: SponsorEnquiryPayload[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);

    const validationErrors = validateSponsorEnquiry(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult(null);
      return;
    }

    setSubmitting(true);
    setResult(null);

    const res = await submitSponsorEnquiry(values, {
      endpoint: activeEndpoint,
      fetchImpl,
    });

    setSubmitting(false);
    setResult(res);

    if (res.status === 'confirmed') {
      setValues(INITIAL_VALUES);
    }
  };

  const copySummary = async () => {
    const summary = [
      `Event: ${EVENT_INFO.displayTitle}`,
      `Organisation: ${values.organisation}`,
      `Contact Name: ${values.contactName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      `Sponsorship Interest: ${values.interest}`,
      `Message: ${values.message}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="loom-panel" style={{ padding: '1.35rem' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.6rem',
          marginBottom: '1rem',
        }}
      >
        <div>
          <div className="chapter-code" style={{ marginBottom: '0.2rem' }}>
            ALLIANCE // PARTNERSHIP ENQUIRY
          </div>
          <h3
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: '1.25rem',
            }}
          >
            Sponsor &amp; Partner Enquiry Form
          </h3>
        </div>

        <span
          className={`hanko-seal ${
            activeEndpoint ? 'hanko-seal--confirmed' : 'hanko-seal--placeholder'
          }`}
        >
          {activeEndpoint ? 'Backend Endpoint Connected' : 'Backend Endpoint Not Configured'}
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '0.9rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
            gap: '0.85rem',
          }}
        >
          <FieldInput
            id={`${baseId}-org`}
            label="Organisation / Company"
            value={values.organisation}
            error={errors.organisation}
            placeholder="e.g., Horizon Labs"
            onChange={(v) => updateField('organisation', v)}
          />
          <FieldInput
            id={`${baseId}-name`}
            label="Contact Name"
            value={values.contactName}
            error={errors.contactName}
            placeholder="e.g., Aarav Nair"
            onChange={(v) => updateField('contactName', v)}
          />
          <FieldInput
            id={`${baseId}-email`}
            label="Email"
            type="email"
            value={values.email}
            error={errors.email}
            placeholder="partnerships@company.com"
            onChange={(v) => updateField('email', v)}
          />
          <FieldInput
            id={`${baseId}-phone`}
            label="Phone"
            type="tel"
            value={values.phone}
            error={errors.phone}
            placeholder="+91 98XXXXXXXX"
            onChange={(v) => updateField('phone', v)}
          />
        </div>

        <div>
          <label htmlFor={`${baseId}-interest`} className="sponsor-field-label">
            Sponsorship Interest *
          </label>
          <select
            id={`${baseId}-interest`}
            value={values.interest}
            onChange={(e) => updateField('interest', e.target.value)}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? `${baseId}-interest-err` : undefined}
            className="sponsor-input"
          >
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt} style={{ background: '#0b1020', color: '#f5f2ea' }}>
                {opt}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p id={`${baseId}-interest-err`} role="alert" className="sponsor-field-error">
              {errors.interest}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${baseId}-message`} className="sponsor-field-label">
            Message *
          </label>
          <textarea
            id={`${baseId}-message`}
            rows={3}
            value={values.message}
            onChange={(e) => updateField('message', e.target.value)}
            placeholder="Share your preferred sponsorship tier, prizes/credits, or questions for the Genesis organisers..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${baseId}-message-err` : undefined}
            className="sponsor-input"
            style={{ resize: 'vertical' }}
          />
          {errors.message && (
            <p id={`${baseId}-message-err`} role="alert" className="sponsor-field-error">
              {errors.message}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
          <button
            type="submit"
            disabled={submitting}
            className="btn-prism btn-prism--primary"
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                Sending to Server...
              </>
            ) : (
              <>
                <Send size={16} aria-hidden="true" />
                Send Sponsorship Enquiry
              </>
            )}
          </button>

          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Official Contact Email: {EVENT_INFO.status.contactEmail}
          </span>
        </div>
      </form>

      {/* Honest Result States */}
      {result?.status === 'confirmed' && (
        <div
          role="status"
          className="loom-panel"
          style={{
            marginTop: '1rem',
            padding: '0.95rem 1rem',
            borderColor: 'var(--accent-emerald)',
            background: 'rgba(63, 216, 154, 0.12)',
            display: 'flex',
            gap: '0.7rem',
            alignItems: 'flex-start',
          }}
        >
          <CheckCircle2 size={19} style={{ color: 'var(--accent-emerald)', flexShrink: 0 }} />
          <div>
            <strong style={{ display: 'block', color: 'var(--accent-emerald)' }}>
              Enquiry Confirmed by Server
            </strong>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
              {result.serverMessage}
            </span>
          </div>
        </div>
      )}

      {result?.status === 'unconfigured' && (
        <div
          role="status"
          className="loom-panel"
          style={{
            marginTop: '1rem',
            padding: '1rem',
            borderColor: 'var(--accent-cyan)',
            background: 'rgba(56, 226, 212, 0.08)',
          }}
        >
          <div style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
            <ServerOff
              size={19}
              style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: '2px' }}
              aria-hidden="true"
            />
            <div style={{ minWidth: 0 }}>
              <strong style={{ display: 'block', color: 'var(--accent-cyan)' }}>
                Not Sent — No Live Backend Connected Yet
              </strong>
              <p style={{ margin: '0.25rem 0 0.7rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {result.reason} You can copy your validated enquiry below once organisers publish{' '}
                {EVENT_INFO.status.contactEmail}.
              </p>
              <button
                type="button"
                onClick={copySummary}
                className="btn-prism btn-prism--cyan"
                style={{ minHeight: '36px', padding: '0.35rem 0.8rem', fontSize: '0.8rem' }}
              >
                <Copy size={14} aria-hidden="true" />
                {copied ? 'Summary Copied!' : 'Copy Enquiry Summary'}
              </button>
            </div>
          </div>
        </div>
      )}

      {result?.status === 'error' && (
        <div
          role="alert"
          className="loom-panel"
          style={{
            marginTop: '1rem',
            padding: '0.95rem 1rem',
            borderColor: 'var(--accent-vermilion)',
            background: 'var(--accent-vermilion-soft)',
            display: 'flex',
            gap: '0.7rem',
            alignItems: 'flex-start',
          }}
        >
          <AlertTriangle
            size={19}
            style={{ color: 'var(--accent-vermilion)', flexShrink: 0 }}
            aria-hidden="true"
          />
          <div>
            <strong style={{ display: 'block', color: '#ff9ba5' }}>Delivery Failed</strong>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
              {result.errorMessage}
            </span>
          </div>
        </div>
      )}

      <style>{`
        .sponsor-field-label {
          display: block;
          margin-bottom: 0.35rem;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.04em;
          color: var(--text-secondary);
        }
        .sponsor-input {
          width: 100%;
          min-height: 42px;
          padding: 0.55rem 0.75rem;
          border-radius: 6px;
          border: 1px solid var(--border-subtle);
          background: rgba(7, 10, 20, 0.75);
          color: var(--text-primary);
          font-size: 0.94rem;
        }
        .sponsor-input:focus {
          border-color: var(--accent-cyan);
          outline: 2px solid rgba(56, 226, 212, 0.35);
          outline-offset: 1px;
        }
        .sponsor-input[aria-invalid='true'] {
          border-color: var(--accent-vermilion);
        }
        .sponsor-field-error {
          margin: 0.3rem 0 0;
          font-size: 0.8rem;
          color: #ff9ba5;
        }
        .spin-icon {
          animation: genesis-spin 0.9s linear infinite;
        }
        @keyframes genesis-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

interface FieldInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: 'text' | 'email' | 'tel';
  placeholder?: string;
}

function FieldInput({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
}: FieldInputProps) {
  const errId = `${id}-err`;
  return (
    <div style={{ minWidth: 0 }}>
      <label htmlFor={id} className="sponsor-field-label">
        {label} *
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        className="sponsor-input"
      />
      {error && (
        <p id={errId} role="alert" className="sponsor-field-error">
          {error}
        </p>
      )}
    </div>
  );
}
