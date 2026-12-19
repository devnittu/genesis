export interface SponsorEnquiryPayload {
  organisation: string;
  contactName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

export type SponsorSubmitResult =
  | { status: 'confirmed'; serverMessage: string }
  | { status: 'unconfigured'; reason: string }
  | { status: 'error'; errorMessage: string };

export function getConfiguredSponsorEndpoint(): string | null {
  const raw = import.meta.env.VITE_SPONSOR_ENDPOINT;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Dispatches sponsor enquiry ONLY to a real configured backend endpoint.
 * Never fabricates delivery or returns `confirmed` when no endpoint exists.
 */
export async function submitSponsorEnquiry(
  payload: SponsorEnquiryPayload,
  options?: { endpoint?: string | null; fetchImpl?: typeof fetch }
): Promise<SponsorSubmitResult> {
  const endpoint =
    options?.endpoint !== undefined ? options.endpoint : getConfiguredSponsorEndpoint();

  if (!endpoint) {
    return {
      status: 'unconfigured',
      reason:
        'No live sponsor enquiry backend endpoint is configured (VITE_SPONSOR_ENDPOINT is unset). Your message has NOT been transmitted.',
    };
  }

  const fetchFn = options?.fetchImpl ?? fetch;

  try {
    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        event: 'Genesis',
        ...payload,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        errorMessage: `Server rejected the request (HTTP ${response.status}). No enquiry was confirmed.`,
      };
    }

    let serverMessage = 'Server confirmed receipt of your Genesis partnership enquiry.';
    try {
      const json = (await response.json()) as { message?: string; ok?: boolean };
      if (json && typeof json.message === 'string' && json.message.trim()) {
        serverMessage = json.message;
      }
    } catch {
      // 2xx with empty/non-JSON body still represents real server confirmation
    }

    return {
      status: 'confirmed',
      serverMessage,
    };
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Network error';
    return {
      status: 'error',
      errorMessage: `Could not reach sponsor backend (${detail}). Nothing was delivered.`,
    };
  }
}
