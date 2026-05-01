
"use client";

import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { PasswordInput } from "./password-toggle";
import { resetPasswordSchema, ResetPasswordValues } from "../validation/reset-validation";
import { ResetPasswordFormProps } from "@/types/auth.types";
import { toast } from "sonner";
import { resetPassword } from "@/src/services/auth.service";


function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();

  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const mutation = useMutation({
    mutationFn: resetPassword,
    onSuccess: (data) => {
      toast(data.message || "Password reset successfully!");
      router.push("/login");
    },
  });

  function onSubmit(values:ResetPasswordValues) {
    if (!token) {
      toast.error("Reset token is missing from the URL. Please check your email link.");
      return;
    }
    mutation.mutate({
      token,
      password: values.password,
    });
  }

  return (
    <div className="w-full max-w-md rounded-lg border bg-white p-6 shadow-lg">
      <div className="space-y-1 mb-4">
        <h1 className="text-2xl font-semibold">Reset Password</h1>
        <p className="text-sm text-gray-500">
          Enter your new password below.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New Password</FormLabel>
                <FormControl>
                  <PasswordInput placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {mutation.isError && (
            <p className="text-sm font-medium text-destructive">
              {(mutation.error as any)?.message ||
                "Something went wrong."}
            </p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default ResetPasswordForm;