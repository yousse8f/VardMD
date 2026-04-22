export const queryKeys = {
  currentUser: ["currentUser"] as const,
  dashboardSummary: (role: string) => ["dashboardSummary", role] as const,
  myConsultations: (tab: string, page: number) =>
    ["myConsultations", tab, page] as const,
  recordings: {
    all: ["recordings"] as const,
    lists: () => [...queryKeys.recordings.all, "list"] as const,
    list: (filters: any) => [...queryKeys.recordings.lists(), filters] as const,
    details: () => [...queryKeys.recordings.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.recordings.details(), id] as const,
    playback: (id: string) => [...queryKeys.recordings.all, "playback", id] as const,
    storage: () => [...queryKeys.recordings.all, "storage"] as const,
  },
};


