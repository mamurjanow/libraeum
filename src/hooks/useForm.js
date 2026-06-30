import { useState, useCallback } from "react";

/**
 * Generic form hook.
 * @param {object} initialValues  - { fieldName: defaultValue }
 * @param {function} validate     - (values) => { fieldName: errorString }
 */
export function useForm(initialValues, validate) {
  const [values,   setValues]   = useState(initialValues);
  const [errors,   setErrors]   = useState({});
  const [touched,  setTouched]  = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback((field, value) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: "" }));
  }, []);

  const handleBlur = useCallback((field) => {
    setTouched((t) => ({ ...t, [field]: true }));
  }, []);

  const handleSubmit = useCallback(
    (onSuccess) => {
      const errs = validate(values);
      if (Object.keys(errs).length) {
        setErrors(errs);
        // Mark all as touched so errors show
        const all = {};
        Object.keys(initialValues).forEach((k) => (all[k] = true));
        setTouched(all);
        return;
      }
      setSubmitted(true);
      onSuccess?.(values);
    },
    [values, validate, initialValues]
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  }, [initialValues]);

  return {
    values, errors, touched, submitted,
    handleChange, handleBlur, handleSubmit, reset,
  };
}
