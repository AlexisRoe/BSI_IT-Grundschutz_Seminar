/** Target probability of recalling a card when it comes due (FSRS desired retention, ADR 0023). */
export const REVIEW_RETENTION = 0.9;

/** Cards shown before a card graded "Nochmal" comes back in the same session. */
export const REVIEW_AGAIN_GAP = 5;

/** Default number of cards seen for the first time per day. */
export const REVIEW_NEW_PER_DAY = 20;

/** Choices offered in the settings for new cards per day. */
export const REVIEW_NEW_PER_DAY_OPTIONS = [10, 20, 30, 50] as const;

/** Most cards in one review session. */
export const REVIEW_SESSION_MAX = 60;
