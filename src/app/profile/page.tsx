import { signOutUser, updateUser } from '@/libs/action';
import { auth } from '@/libs/auth';
import { redirect } from 'next/navigation';

export default async function ProfilePage() {
  const session = await auth();

  if (!session) {
    redirect('/signin');
  }

  return (
    <>
      <div className="flex justify-center gap-8">
        <h1>Welcome {session.user?.name}</h1>
        <form action={signOutUser}>
          <button>Sign Out</button>
        </form>
      </div>
      <div>
        <form action={updateUser}>
          <input
            type="text"
            name="name"
            defaultValue={session.user?.name ?? ''}
          />
          <button>Update</button>
        </form>
      </div>
    </>
  );
}
