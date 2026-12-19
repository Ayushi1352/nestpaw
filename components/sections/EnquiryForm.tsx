"use client";

import type { EnquiryFormData } from "@/types/templates.types";
import { FormField } from "@/components/ui/FormField";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: EnquiryFormData;
};

/** The contact form. It is a dummy: it shows a sending state, then the thank-you card in its place */
export const EnquiryForm = ({ data }: Props) => {
  const { submitting, submitted, onSubmit, reset } = useFormSubmit();
  if (!data) return null;

  return submitted ? (
    <FormSuccess
      title={data.successTitle}
      message={data.success}
      resetText={data.resetText}
      onReset={reset}
    />
  ) : (
    <form onSubmit={onSubmit} className="space-y-4 lg:space-y-[1.3rem]">
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.3rem]">
        <FormField id="name" field={data.fields.name} />
        <FormField id="email" field={data.fields.email} type="email" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.3rem]">
        <FormField id="phone" field={data.fields.phone} type="tel" />
        <FormField id="subject" field={data.fields.subject} />
      </div>
      <FormField id="message" field={data.fields.message} type="textarea" />
      <SubmitButton submitting={submitting} text={data.button} sendingText={data.sending} />
    </form>
  );
};
