import { useEffect, useState } from 'react';
import FormField from '../common/FormField';
import FormTextArea from '../common/FormTextArea';
import PrimaryButton from '../common/PrimaryButton';
import AlertBanner from '../common/AlertBanner';
import { companyService } from '../../services/companyService';

const todayISO = () => new Date().toISOString().split('T')[0];

const ApplicationForm = ({ initialValues, onSubmit, submitLabel }) => {
  const [companyOptions, setCompanyOptions] = useState([]);
  const [companySearch, setCompanySearch] = useState('');
  const [isLoadingCompanies, setIsLoadingCompanies] = useState(true);

  const [values, setValues] = useState({
    companyId: initialValues?.companyId || '',
    appliedDate: initialValues?.appliedDate || todayISO(),
    notes: initialValues?.notes || '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    const loadCompanies = async () => {
      setIsLoadingCompanies(true);
      try {
        const data = await companyService.getCompanies({
          search: companySearch || undefined,
          size: 20,
        });
        if (isCurrent) setCompanyOptions(data.content);
      } finally {
        if (isCurrent) setIsLoadingCompanies(false);
      }
    };
    loadCompanies();
    return () => {
      isCurrent = false;
    };
  }, [companySearch]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    const validationErrors = {};
    if (!values.companyId) validationErrors.companyId = 'Select a company';
    if (!values.appliedDate) validationErrors.appliedDate = 'Applied date is required';
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSaving(true);
    try {
      await onSubmit({ ...values, companyId: Number(values.companyId) });
    } catch (err) {
      const fieldErrors = err.response?.data?.fieldErrors;
      if (fieldErrors) setErrors(fieldErrors);
      setServerError(err.response?.data?.message || 'Could not save this application.');
    } finally {
      setIsSaving(false);
    }
  };

  const isEditingExistingCompany = Boolean(initialValues?.companyId);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <AlertBanner message={serverError} />

      <div>
        <label htmlFor="companyId" className="block text-sm font-medium text-ink mb-1.5">
          Company
        </label>
        {!isEditingExistingCompany && (
          <input
            type="text"
            value={companySearch}
            onChange={(e) => setCompanySearch(e.target.value)}
            placeholder="Search companies…"
            className="w-full mb-2 rounded-lg border border-border bg-paper px-3.5 py-2 text-sm text-ink
              placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-forest-500/40 focus:border-forest-500"
          />
        )}
        <select
          id="companyId"
          name="companyId"
          value={values.companyId}
          onChange={handleChange}
          className={`w-full rounded-lg border bg-paper px-3.5 py-2.5 text-sm text-ink
            focus:outline-none focus:ring-2 focus:ring-forest-500/40 focus:border-forest-500
            ${errors.companyId ? 'border-danger' : 'border-border'}`}
        >
          <option value="">
            {isLoadingCompanies ? 'Loading companies…' : 'Select a company'}
          </option>
          {initialValues?.companyId && initialValues?.companyName && (
            <option value={initialValues.companyId}>{initialValues.companyName}</option>
          )}
          {companyOptions
            .filter((c) => c.id !== initialValues?.companyId)
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — {c.role}
              </option>
            ))}
        </select>
        {errors.companyId && <p className="mt-1.5 text-xs text-danger">{errors.companyId}</p>}
      </div>

      <FormField
        label="Applied date"
        id="appliedDate"
        name="appliedDate"
        type="date"
        max={todayISO()}
        value={values.appliedDate}
        onChange={handleChange}
        error={errors.appliedDate}
      />

      <FormTextArea
        label="Notes"
        id="notes"
        name="notes"
        placeholder="Referral contact, round details, follow-ups…"
        value={values.notes}
        onChange={handleChange}
        error={errors.notes}
      />

      <PrimaryButton type="submit" isLoading={isSaving} className="w-auto px-6">
        {submitLabel}
      </PrimaryButton>
    </form>
  );
};

export default ApplicationForm;
