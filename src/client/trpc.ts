import { createTRPCProxyClient, httpBatchLink } from '@trpc/client';
import type { AppRouter } from '../server/appRouter';

function getBaseUrl() {
    if (typeof window !== 'undefined') {
        return '';
    }

    return 'http://localhost:3000';
}

export const trpcClient = createTRPCProxyClient<AppRouter>({
    links: [
        httpBatchLink({
            url: `${getBaseUrl()}/api/trpc`,
        }),
    ],
});