import z from "zod";

//#region user/index.d.ts
declare const userSchema: z.ZodObject<{
  firstName: z.ZodString;
  lastName: z.ZodString;
  email: z.ZodEmail;
  password: z.ZodString;
  dateOfBirth: z.ZodString;
}, z.core.$strip>;
//#endregion
//#region utils/dates.d.ts
declare const isoDateSchema: z.ZodString;
declare const dateOfBirthAtLeast18Schema: z.ZodString;
//#endregion
export { dateOfBirthAtLeast18Schema, isoDateSchema, userSchema };