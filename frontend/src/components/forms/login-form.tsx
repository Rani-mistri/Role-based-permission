"use client";

import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { PasswordInput } from "./password-toggle";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/src/context/AuthContext";
import { signInSchema, signInDefaultValues, type SignInFormValues } from "../validation/login-validation";
import { ROUTES } from "@/src/constants/auth.contstant";
import { toast } from "sonner";

export default function LoginForm() {
  const router = useRouter();
  const { login } = useAuth();

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: signInDefaultValues,
  });

  const { mutate, isPending, error: mutationError } = useMutation({
    mutationFn: ({ email, password }: SignInFormValues) => login(email, password),
    onSuccess: (response) => {
      if (!response.success) return;

      if (response.data?.requiresTwoFactor) {
        toast.success("Please enter your 2FA code");

        router.replace(
          `${ROUTES.VERYFI_2FA}?userId=${response.data.userId}`
        );

        return;
      }
      router.replace(ROUTES.DASHBOARD);
    }
  });

  return (

    <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-2xl">
      <div className="relative hidden md:block">
        <Image src="/background-image.webp" alt="Auth Background" fill className="object-cover" priority />
        <div className="absolute inset-0 border-4 border-white rounded-2xl m-6" />
      </div>

      <div className="p-8 md:p-14 flex flex-col justify-center">
        <h1 className="text-3xl font-serif mb-2">Welcome Back</h1>
        <p className="text-gray-500 mb-8">Enter your email and password to access your account</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit((v) => mutate(v))} className="space-y-5">

            <FormField control={form.control} name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input placeholder="Enter your email" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField control={form.control} name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl><PasswordInput placeholder="Enter your password" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex items-center justify-between">
              <FormField control={form.control} name="remember"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-2 space-y-0">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormLabel className="text-sm font-normal">Remember me</FormLabel>
                  </FormItem>
                )}
              />

              <Link
                href={ROUTES.Forgot_Password}
                className="text-sm text-gray-600 hover:underline">
                Forgot Password
              </Link>
            </div>

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Signing in..." : "Sign In"}
            </Button>

            <Button
              type="button"
              variant="outline"
              className="w-full flex items-center gap-2"
            >
              <Image src="/google-icon-logo-svgrepo-com.svg" alt="Google" width={18} height={18} />
              login with Google
            </Button>
          </form>
        </Form>

        {mutationError && (
          <p className="text-sm text-center mt-4 text-red-600">
            Invalid email or password. Please try again.
          </p>
        )}

        <p className="text-sm text-center mt-8 text-gray-600">
          Don't have an account?{" "}
          <Link href={ROUTES.REGISTER} className="font-medium text-black hover:underline">Sign Up</Link>
        </p>
      </div>
    </div >
  );
}