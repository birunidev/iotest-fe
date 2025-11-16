"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useTranslations, useLocale } from "next-intl";
import { useState } from "react";
import { subscribeEmail } from "@/api/subscribers";

export default function EmailSubscription() {
  const t = useTranslations();
  const locale = useLocale();
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const validationSchema = Yup.object().shape({
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
  });

  const formik = useFormik({
    initialValues: { email: "" },
    validationSchema: validationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      // Ensure field is touched to show validation errors
      await formik.setTouched({ email: true });

      // Validate and don't submit if there are errors
      const errors = await formik.validateForm();
      if (Object.keys(errors).length > 0) {
        setSubmitting(false);
        return;
      }

      setSubmitStatus({ type: null, message: "" });

      try {
        const result = await subscribeEmail(values.email, locale);

        if (result.success) {
          setSubmitStatus({
            type: "success",
            message: result.message || "Successfully subscribed!",
          });
          resetForm();
        } else {
          setSubmitStatus({
            type: "error",
            message: result.message || "An error occurred. Please try again.",
          });
        }
      } catch {
        setSubmitStatus({
          type: "error",
          message: "An error occurred. Please try again later.",
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div>
      <form
        onSubmit={formik.handleSubmit}
        className="flex bg-white rounded-lg py-2 px-4 overflow-hidden"
      >
        <input
          type="email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          placeholder={t("common.email")}
          className={`flex-1 px-4 py-2 bg-white text-[#4B2615] placeholder-gray-400 border-none outline-none min-w-[250px] ${
            formik.errors.email && formik.touched.email ? "border-red-500" : ""
          }`}
        />
        <button
          type="submit"
          disabled={formik.isSubmitting}
          className="px-6 py-2 bg-[#4B2615] text-white hover:bg-[#5a2f1c] transition-colors whitespace-nowrap rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {formik.isSubmitting
            ? t("common.subscribing")
            : t("common.subscribe")}
        </button>
      </form>

      {/* Validation Errors */}
      {formik.errors.email && formik.touched.email && (
        <div className="mt-2 text-red-500 text-sm">{formik.errors.email}</div>
      )}

      {/* Submit Status */}
      {submitStatus.type && (
        <div
          className={`mt-2 text-sm ${
            submitStatus.type === "success" ? "text-green-600" : "text-red-500"
          }`}
        >
          {submitStatus.message}
        </div>
      )}
    </div>
  );
}
