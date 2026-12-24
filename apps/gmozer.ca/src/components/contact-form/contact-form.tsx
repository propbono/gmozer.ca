"use client";

import { Button, Input, Label, Textarea, useToast } from "@gmozer/ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { sendEmail } from "@/actions/contact";
import { type ContactFormData, contactFormSchema } from "@/schemas/contact";

export function ContactForm() {
	const [isPending, startTransition] = useTransition();
	const { toast } = useToast();
	const t = useTranslations("contact.form");

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<ContactFormData>({
		resolver: zodResolver(contactFormSchema),
	});

	const onSubmit = (data: ContactFormData) => {
		const formData = new FormData();
		for (const [key, value] of Object.entries(data)) {
			formData.append(key, value);
		}

		startTransition(async () => {
			const result = await sendEmail(formData);
			if (result.success) {
				toast({
					title: t("success.title"),
					description: t("success.message"),
					variant: "success",
					duration: 5000,
				});
				reset();
			} else {
				toast({
					title: t("error.title"),
					description: result.error || t("error.message"),
					variant: "destructive",
					duration: 5000,
				});
			}
		});
	};

	return (
		<form
			id="contact-form"
			onSubmit={handleSubmit(onSubmit)}
			className="flex flex-col gap-6"
		>
			<Input
				type="text"
				{...register("website")}
				className="hidden"
				tabIndex={-1}
				autoComplete="off"
				aria-hidden="true"
			/>
			<div>
				<Label htmlFor="fullname">{t("fields.fullName.label")}</Label>
				<Input
					{...register("fullname")}
					id="fullname"
					aria-label={t("fields.fullName.ariaLabel")}
					aria-invalid={!!errors.fullname}
					aria-describedby={errors.fullname ? "fullname-error" : undefined}
					aria-required="true"
					placeholder={t("fields.fullName.placeholder")}
				/>
				<div className="h-5">
					{errors.fullname && (
						<p
							id="fullname-error"
							role="alert"
							className="text-sm text-destructive-text"
						>
							{t("fields.fullName.error")}
						</p>
					)}
				</div>
			</div>
			<div>
				<Label htmlFor="email">{t("fields.email.label")}</Label>
				<Input
					{...register("email")}
					id="email"
					aria-label={t("fields.email.ariaLabel")}
					aria-invalid={!!errors.email}
					aria-describedby={errors.email ? "email-error" : undefined}
					aria-required="true"
					placeholder={t("fields.email.placeholder")}
				/>
				<div className="h-5">
					{errors.email && (
						<p
							id="email-error"
							role="alert"
							className="text-sm text-destructive-text"
						>
							{t("fields.email.error")}
						</p>
					)}
				</div>
			</div>
			<div>
				<Label htmlFor="message">{t("fields.message.label")}</Label>
				<Textarea
					{...register("message")}
					id="message"
					aria-label={t("fields.message.ariaLabel")}
					aria-invalid={!!errors.message}
					aria-describedby={errors.message ? "message-error" : undefined}
					aria-required="true"
					placeholder={t("fields.message.placeholder")}
				/>
				<div className="h-5">
					{errors.message && (
						<p
							id="message-error"
							role="alert"
							className="text-sm text-destructive-text"
						>
							{t("fields.message.error")}
						</p>
					)}
				</div>
			</div>
			<Button
				variant="default"
				className="uppercase w-full"
				disabled={isPending}
			>
				{isPending ? t("fields.submit.loading") : t("fields.submit.label")}
			</Button>
		</form>
	);
}
