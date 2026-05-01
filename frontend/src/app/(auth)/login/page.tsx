
import LoginForm from '@/src/components/forms/login-form';
import { pageMetadata } from '@/src/lib/seo/metadeta';

export const metadata = pageMetadata.login;

export default function loginpage() {
  return (
        <LoginForm />
  );
}




