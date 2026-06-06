import { router, publicProcedure } from '../trpc';
import * as z from 'zod';

export type User = {
    id: number,
    name: string,
};

let users: User[] = [{id: 1, name: "John"}, {id: 2, name: "Maria"}, { id: 3, name: "Camila" } ];
const lastUserId = users[users.length - 1]?.id;
let nextId = lastUserId;

export const userRouter = router({

    // Return a User List
    userList: publicProcedure.query(async () => {
        return users;
    }),

    // Return user by ID
    userById: publicProcedure.input(z.string()).query( async (opts) => {
        const { input } = opts;
        const result: User | undefined = users.find( user => user.id === Number(input) );

        return result;
    }),

    // create user
    createUser: publicProcedure.input(z.object({ name: z.string() })).mutation( async (opts) => {
        const { input } = opts;

        !nextId ? nextId = 1 : nextId++;
        const user: User = { id: Number(nextId), ...input };
        users.push(user);

        return user;
    }),

});