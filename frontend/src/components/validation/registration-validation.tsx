import { z } from "zod";

const signupSchema = z.object({
  firstname: z.string().min(1, { message: "First name is required" })
    .regex(/^[a-zA-Z]+$/, { message: "First name must contain only letters" })
    .max(50, { message: "First name must be 50 characters or less" }),

  lastname: z.string().min(1, { message: "Last name is required" })
    .regex(/^[a-zA-Z]+$/, { message: "Last name must contain only letters" })
    .max(50, { message: "Last name must be 50 characters or less" }),
  email: z.string().email("Please enter a valid email"),
  password: z
    .string()
    .min(8, { message: "Password should have minimum length of 8" })
    .max(15, "Password is too long")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, {
      message:
        "Should Contain at least one uppercase letter, one lowercase letter, one number and one special character"
    }),
  remember: z.boolean().optional()
});

const signupDefaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};

export type SignupFormValues = z.infer<typeof signupSchema>;

export { signupSchema, signupDefaultValues, };