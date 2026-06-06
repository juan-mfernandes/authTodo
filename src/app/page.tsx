'use client'

import { useState } from 'react';
import { CreateUserForm } from './components/CreateUserForm';
import { UserList } from './components/UserList';

export default function Home() {
    const [reloadKey, setReloadKey] = useState(0);


    return (
        <main>
            <h1>
                Projeto Inicializado com sucesso!
            </h1>
            <p>Lista carregada via tRPC:</p>
            <CreateUserForm onUserCreated={() => setReloadKey( (value) => value + 1 )} />
            <UserList reloadKey={reloadKey}/>
        </main>
    );
};