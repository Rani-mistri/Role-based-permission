import { z } from "zod";

const signInSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z
    .string()
    .min(5, { message: "Password should have minimum length of 8" })
    .max(15, "Password is too long"),
  remember: z.boolean().optional()
});

const signInDefaultValues = {
  email: "",
  password: "",
};

export type SignInFormValues = z.infer<typeof signInSchema>;

export { signInSchema, signInDefaultValues };