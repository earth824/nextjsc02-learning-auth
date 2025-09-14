import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import GitHub from 'next-auth/providers/github';
import Google from 'next-auth/providers/google';

// signIn('')
export const { handlers, signIn, auth, signOut } = NextAuth({
  providers: [
    Google({
      profile(profile) {
        // console.log({ profile });
        return { id: 'ggId', name: 'Earth', email: 'test@mail.com' };
      }
    }),
    GitHub,
    Credentials({
      // credentials: {
      //   email: {
      //     type: 'text',
      //     placeholder: 'Enter your email',
      //     label: 'Email: '
      //   },
      //   password: {
      //     type: 'password',
      //     placeholder: 'Enter your password',
      //     label: 'Password: '
      //   }
      // },
      authorize(credentials) {
        console.log(credentials);
        // User: Partial<{ email:string,id:string;name:string;image:string }>
        // const user = await prisma.user.findUnique({where: {email: credentials.email}})
        // if (!user) return null
        // const isPasswordMatch = await bcrypt.compare(credentials.password, user.password)
        // if (!isPasswordMatch) return null
        // return user
        return {
          id: 'aaa',
          email: 'john@mail.com',
          name: 'john',
          image: 'http://image.com',
          role: 'admin'
        };
      }
    })
  ],
  callbacks: {
    // 1. Executed after success signin (token: payload before signJwt), trigger: signIn
    // 2. Executed after session called (token: payload after verify), trigger: undefined
    jwt({ token, user, trigger, session, account, profile }) {
      // console.log({ token });
      // console.log({ user });
      // console.log({ trigger });
      // console.log({ session });
      // console.log({ account });
      // console.log({ profile });
      if (user) {
        token.role = (user as any).role;
      }
      return token;
    },
    // Executed after session called
    session({ session, token }) {
      console.log({ token });
      console.log({ session });
      (session.user as any).role = token.role;
      (session.user as any).id = token.sub;
      return session;
    }
  }
});
