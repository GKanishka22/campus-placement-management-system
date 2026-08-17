import { useState } from 'react';
import FormField from '../common/FormField';
import FormTextArea from '../common/FormTextArea';
import PrimaryButton from '../common/PrimaryButton';
import AlertBanner from '../common/AlertBanner';

const ProfileForm = ({ initialValues, onSubmit }) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSuccessMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');
    setSuccessMessage('');
    setIsSaving(true);

    try {
      const payload = {
        ...values,
        graduationYear: values.graduationYear ? Number(values.graduationYear) : null,
        cgpa: values.cgpa ? Number(values.cgpa) : null,
      };
      await onSubmit(payload);
      setSuccessMessage('Profile updated successfully.');
    } catch (err) {
      const fieldErrors = err.response?.data?.fieldErrors;
      if (fieldErrors) setErrors(fieldErrors);
      setServerError(err.response?.data?.message || 'Could not update your profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <AlertBanner message={serverError} />
      <AlertBanner message={successMessage} variant="success" />

      <FormField
        label="Full name"
        id="fullName"
        name="fullName"
        type="text"
        value={values.fullName || ''}
        onChange={handleChange}
        error={errors.fullName}
      />

      <div className="grid grid-cols-2 gap-4">
        <FormField
          label="College"
          id="college"
          name="college"
          type="text"
          value={values.college || ''}
          onChange={handleChange}
          error={errors.college}
        />
        <FormField
          label="Branch"
          id="branch"
          name="branch"
          type="text"
          value={values.branch || ''}
          onChange={handleChange}
          error={errors.branch}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormField
          label="Graduation year"
          id="graduationYear"
          name="graduationYear"
          type="number"
          value={values.graduationYear || ''}
          onChange={handleChange}
          error={errors.graduationYear}
        />
        <FormField
          label="CGPA"
          id="cgpa"
          name="cgpa"
          type="number"
          step="0.01"
          min="0"
          max="10"
          value={values.cgpa || ''}
          onChange={handleChange}
          error={errors.cgpa}
        />
      </div>

      <FormTextArea
        label="Skills"
        id="skills"
        name="skills"
        placeholder="React, Java, Spring Boot, MySQL…"
        value={values.skills || ''}
        onChange={handleChange}
        error={errors.skills}
      />

      <div className="grid grid-cols-2 gap-4">
        <FormField
          label="LinkedIn URL"
          id="linkedinUrl"
          name="linkedinUrl"
          type="url"
          placeholder="https://linkedin.com/in/…"
          value={values.linkedinUrl || ''}
          onChange={handleChange}
          error={errors.linkedinUrl}
        />
        <FormField
          label="GitHub URL"
          id="githubUrl"
          name="githubUrl"
          type="url"
          placeholder="https://github.com/…"
          value={values.githubUrl || ''}
          onChange={handleChange}
          error={errors.githubUrl}
        />
      </div>

      <PrimaryButton type="submit" isLoading={isSaving} className="w-auto px-6">
        Save changes
      </PrimaryButton>
    </form>
  );
};

export default ProfileForm;
