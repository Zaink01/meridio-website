import type {
  EnquiryAdapter,
  EnquirySubmissionPayload,
  EnquirySubmissionResult,
} from '@/lib/enquiry/types';

export interface MockEnquiryAdapterOptions {
  /** Simulated local validation/processing delay in ms. */
  readonly delayMs?: number;
  /** Optional deterministic failure hook for unit/E2E retry verification. */
  readonly shouldFail?: (payload: EnquirySubmissionPayload) => boolean;
}

/**
 * Local Mock Enquiry Submission Handler (Phases 3–7).
 *
 * Zero network requests, zero Zoho CRM/Forms connections, zero database writes,
 * and zero credential handling.
 */
export function createMockEnquiryAdapter(options: MockEnquiryAdapterOptions = {}): EnquiryAdapter {
  const { delayMs = 280, shouldFail } = options;

  return {
    mode: 'mock',
    async submit(payload): Promise<EnquirySubmissionResult> {
      if (delayMs > 0) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
      }

      if (shouldFail?.(payload)) {
        return {
          ok: false,
          mode: 'mock',
          code: 'SUBMISSION_FAILED',
          message: 'Your enquiry couldn’t be sent. Please try again.',
        };
      }

      return {
        ok: true,
        mode: 'mock',
        referenceId: `mock-preview-${Date.now()}`,
      };
    },
  };
}
