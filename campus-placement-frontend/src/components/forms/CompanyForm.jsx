import { useState } from 'react';
import FormField from '../common/FormField';
import FormTextArea from '../common/FormTextArea';
import PrimaryButton from '../common/PrimaryButton';
import AlertBanner from '../common/AlertBanner';

const emptyValues = {
  name: '',
  role: '',
  logoUrl: '',
  packageLpa: '',
  internshipStipend: '',
  minCgpa: '',
  requiredSkills: '',
  recruitmentProcess: '',
  officialWebsite: '',
};

const CompanyForm = ({ initialValues, onSubmit, submitLabel }) => {
  const [values, setValues] = useState({ ...emptyValues, ...initialValues });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    if (!values.name || !values.name.trim()) {
      setErrors({ name: 'Company name is required' });
      return;
    }

    setIsSaving(true);
    try {
      await onSubmit({
        ...values,
        packageLpa: values.packageLpa ? Number(values.packageLpa) : null,
        internshipStipend: values.internshipStipend ? Number(values.internshipStipend) : null,
        minCgpa: values.minCgpa ? Number(values.minCgpa) : null,
      });
    } catch (err) {
      const fieldErrors = err.response?.data?.fieldErrors;
      if (fieldErrors) setErrors(fieldErrors);
      setServerError(err.response?.data?.message || 'Could not save this company.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <AlertBanner message={serverError} />

      <div className="grid grid-cols-2 gap-4">
        <FormField
          label="Company name"
          id="name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
        <FormField
          label="Role"
          id="role"
          name="role"
          type="text"
          placeholder="SDE Intern"
          value={values.role}
          onChange={handleChange}
          error={errors.role}
        />
      </div>

      <FormField
        label="Logo URL"
        id="logoUrl"
        name="logoUrl"
        type="url"
        value={values.logoUrl}
        onChange={handleChange}
        error={errors.logoUrl}
      />

      <div className="grid grid-cols-3 gap-4">
        <FormField
          label="Package (LPA)"
          id="packageLpa"
          name="packageLpa"
          type="number"
          step="0.01"
          min="0"
          value={values.packageLpa}
          onChange={handleChange}
          error={errors.packageLpa}
        />
        <FormField
          label="Stipend (₹/mo)"
          id="internshipStipend"
          name="internshipStipend"
          type="number"
          min="0"
          value={values.internshipStipend}
          onChange={handleChange}
          error={errors.internshipStipend}
        />
        <FormField
          label="Min CGPA"
          id="minCgpa"
          name="minCgpa"
          type="number"
          step="0.01"
          min="0"
          max="10"
          value={values.minCgpa}
          onChange={handleChange}
          error={errors.minCgpa}
        />
      </div>

      <FormTextArea
        label="Required skills"
        id="requiredSkills"
        name="requiredSkills"
        placeholder="React, Java, Spring Boot, SQL…"
        value={values.requiredSkills}
        onChange={handleChange}
        error={errors.requiredSkills}
      />

      <FormTextArea
        label="Recruitment process"
        id="recruitmentProcess"
        name="recruitmentProcess"
        placeholder="Online Assessment → Technical Interview → HR…"
        value={values.recruitmentProcess}
        onChange={handleChange}
        error={errors.recruitmentProcess}
      />

      <FormField
        label="Official website"
        id="officialWebsite"
        name="officialWebsite"
        type="url"
        value={values.officialWebsite}
        onChange={handleChange}
        error={errors.officialWebsite}
      />

      <PrimaryButton type="submit" isLoading={isSaving} className="w-auto px-6">
        {submitLabel}
      </PrimaryButton>
    </form>
  );
};

export default CompanyForm;
