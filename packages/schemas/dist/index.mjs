import z from "zod";
import dayjs from "dayjs";

//#region utils/dates.ts
const isoDateSchema = z.string().superRefine((date, ctx) => {
	const regex = /^\d{4}-\d{2}-\d{2}$/;
	if (!regex.test(date)) ctx.addIssue({
		code: "invalid_format",
		message: `expected YYYY-MM-DD format, received ${date}`,
		format: "date"
	});
});
const dateOfBirthAtLeast18Schema = isoDateSchema.superRefine((date, ctx) => {
	const age = dayjs().startOf("day").diff(date, "year");
	if (age < 18) ctx.addIssue({
		code: "too_small",
		minimum: 18,
		origin: "date",
		message: `expected age to be 18+, received ${age}`
	});
});

//#endregion
//#region user/index.ts
const userSchema = z.object({
	firstName: z.string(),
	lastName: z.string(),
	email: z.email(),
	password: z.string(),
	dateOfBirth: dateOfBirthAtLeast18Schema
});

//#endregion
export { dateOfBirthAtLeast18Schema, isoDateSchema, userSchema };