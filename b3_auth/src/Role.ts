export const Role = {
    USER: 0,
    EXPERT: 1,
    ADMIN: 2
} as const;

export type Role = typeof Role[keyof typeof Role];