'use client';

import { useEffect, useState } from 'react';
import { trpcClient } from '../../client/trpc';

type UserListProps = {
    reloadKey: number;
};

export function UserList({ reloadKey }: UserListProps) {
    const [users, setUsers] = useState<Awaited<ReturnType<typeof trpcClient.user.userList.query>>>([]);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;

        async function loadUsers() {
            try {
                const result = await trpcClient.user.userList.query();

                if (!cancelled) {
                    setUsers(result);
                }
            } catch (cause) {
                if (!cancelled) {
                    setError(cause instanceof Error ? cause.message : 'Erro ao carregar usuarios.');
                }
            } finally {
                if (!cancelled) {
                    setIsLoading(false);
                }
            }
        }

        void loadUsers();

        return () => {
            cancelled = true;
        };
        
    }, [reloadKey]);

    if (isLoading) {
        return <p>Carregando usuarios...</p>;
    }

    if (error) {
        return <p>Erro: {error}</p>;
    }

    return (
        <ul>
            {users.map((user) => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}