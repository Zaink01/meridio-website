/**
 * Operational readiness & content governance flags.
 *
 * Strictly protects unconfirmed capabilities, unrecorded media, unpublished
 * resources, and deferred external integrations (Phase 7 LLM, Phase 8 Zoho).
 */
export const MERIDIO_FLAGS = {
  /**
   * Present virtual sampling / CLO 3D as an operational service (including in
   * Section 02 Capability Strip) ONLY once operational capability and real
   * examples are explicitly confirmed.
   */
  VIRTUAL_SAMPLING_CONFIRMED: false,

  /**
   * Render "A hello from Meridio" video player with captions & transcript ONLY
   * once recorded. When false, show a genuine team photograph with NO inactive
   * play button.
   */
  STUDIO_VIDEO_READY: false,

  /**
   * Render Homepage Section 13 Resources Preview and active resource categories
   * ONLY once finished Journal articles or downloadable templates exist.
   */
  RESOURCES_READY: false,

  /**
   * Phase 7 gate — live server-side LLM concierge integration.
   * Must remain false through Phase 6 (mock simulation only).
   */
  CONCIERGE_LIVE_ENABLED: false,

  /**
   * Phase 8 gate — live Zoho CRM / Zoho Forms enquiry integration.
   * Must remain false through Phase 7 (mock submission only).
   */
  ZOHO_LIVE_ENABLED: false,

  /**
   * Optional WhatsApp follow-up link (only when explicitly configured;
   * never replaces a saved enquiry).
   */
  WHATSAPP_FOLLOWUP_ENABLED: false,

  /**
   * Toggle for the hero retail-experience brand marquee strip (ZARA, H&M, M&S,
   * ASOS, MANGO, COS) framed under a factual, non-endorsement heading.
   * Set to false to remove the strip cleanly before launch if required.
   */
  RETAIL_EXPERIENCE_STRIP_ENABLED: true,
} as const;

export type MeridioFlags = typeof MERIDIO_FLAGS;
