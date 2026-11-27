export const queryKeys = {
    auth: {
        all: ["auth"] as const,
        me: () => [...queryKeys.auth.all, "me"] as const,
    },
    repo: {
        all: ["repo"] as const,
        list: () => [...queryKeys.repo.all, "list"] as const,
        details: (repoId: string) => [...queryKeys.repo.all, "details", repoId] as const,
        status: (repoId: string) => [...queryKeys.repo.all, "status", repoId] as const,
    },
    chat: {
        all: ["chat"] as const,
        sessions: (repositoryId: string) =>
            [...queryKeys.chat.all, "sessions", repositoryId] as const,
        message: (sessionId: string) =>
            [...queryKeys.chat.all, "message", sessionId] as const,
    }
}