'use client'

import { useState } from "react";
import type { SubmitEvent } from "react";
import { trpcClient } from "../../client/trpc";


type CreateUserFormProps = {
    onUserCreated: () => void;
}

export function CreateUserForm({onUserCreated}: CreateUserFormProps) {
    const [name, setName] = useState('');
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!name.trim()) {
            setError('Informe um nome para o usuario.');
            return;
        }

        try {
            await trpcClient.user.createUser.mutate({ name: name.trim() });
            setName('');
            setError(null);
            onUserCreated();
        } catch(cause) {
            setError(cause instanceof Error ? cause.message : 'Erro ao criar usuários.');
        }

    }

    return (
        <form onSubmit={handleSubmit}>
            <p>Crie um novo usuario:</p>
            <input type="text" value={name} onChange={ (e) => setName(e.target.value)}/>
            {error ? <p>{error}</p> : null}
            <button type="submit">Criar usuário</button>
        </form>
    )
}