export const ObservationStatus = {
    PENDING: 0,
    REJECTED: 1,
    VALIDATED: 2
} as const;

export type ObservationStatus = typeof ObservationStatus[keyof typeof ObservationStatus];