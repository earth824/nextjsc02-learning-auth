'use server';

import { redirect } from 'next/navigation';
import { auth, signIn, signOut } from './auth';

export async function signInWithCredentials() {
  await signIn('credentials', {
    name: 'a@mail.com',
    password: '123456',
    redirectTo: '/profile'
  });
}

export async function signInWithGoogle() {
  await signIn('google');
}

export async function signOutUser() {
  await signOut({ redirectTo: '/signin' });
}

export async function updateUser(formData: FormData) {
  // const session = await auth();
  // if (!session) {
  //   redirect('/signin');
  // }
  const user = await getSessionUser();

  // await prisma.user.update({ data: {name: formData.get('name')}, where: {id: session.user?.id;} })
}

async function getSessionUser() {
  const session = await auth();
  if (!session) {
    redirect('/signin');
  }
  // zod validate session object
  if (!session.user) {
    throw new Error('Session user is undefined');
  }
  return session.user;
}
