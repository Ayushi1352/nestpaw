"use client";

import { useState, type FormEvent } from "react";

export const useFormSubmit = () => {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 550);
  };

  return {
    submitting,
    submitted,
    onSubmit,
    reset: () => setSubmitted(false),
  };
};
