'use client';

import { signInWithCredentials, signInWithGoogle } from '@/libs/action';

export default function SignInPage() {
  return (
    <div>
      <form
        className="flex flex-col gap-6 justify-center items-center"
        onSubmit={e => {
          e.preventDefault();
          signInWithCredentials();
        }}
      >
        <div>
          <input type="text" className="px-4 py-2 border" />
        </div>
        <div>
          <input type="text" className="px-4 py-2 border" />
        </div>
        <button>Sign In</button>
        <button type="button" onClick={signInWithGoogle}>
          Sign In with Google
        </button>
      </form>
    </div>
  );
}
