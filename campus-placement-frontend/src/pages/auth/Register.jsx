import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import FormField from '../../components/common/FormField';
import PrimaryButton from '../../components/common/PrimaryButton';
import AlertBanner from '../../components/common/AlertBanner';
import { useAuth } from '../../hooks/useAuth';
import { passwordRequirementsText, validateRegisterForm } from '../../utils/validators';

const initialValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  college: '',
  branch: '',
  graduationYear: '',
};

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    const validationErrors = validateRegisterForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      const { confirmPassword: _confirmPassword, ...payload } = values;
      await register({
        ...payload,
        graduationYear: payload.graduationYear ? Number(payload.graduationYear) : undefined,
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const fieldErrors = err.response?.data?.fieldErrors;
      if (fieldErrors) {
        setErrors(fieldErrors);
      }
      setServerError(
        err.response?.data?.message || 'Could not create your account. Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout heading="Create your account" subheading="Start tracking your placement season today.">
      <AlertBanner message={serverError} />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          label="Full name"
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          placeholder="Ananya Sharma"
          value={values.fullName}
          onChange={handleChange}
          error={errors.fullName}
        />

        <FormField
          label="Email"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@college.edu"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            label="College"
            id="college"
            name="college"
            type="text"
            placeholder="NIT Srinagar"
            value={values.college}
            onChange={handleChange}
            error={errors.college}
          />
          <FormField
            label="Branch"
            id="branch"
            name="branch"
            type="text"
            placeholder="Information Technology"
            value={values.branch}
            onChange={handleChange}
            error={errors.branch}
          />
        </div>

        <FormField
          label="Graduation year"
          id="graduationYear"
          name="graduationYear"
          type="number"
          placeholder="2027"
          value={values.graduationYear}
          onChange={handleChange}
          error={errors.graduationYear}
        />

        <div>
          <FormField
            label="Password"
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
          />
          {!errors.password && (
            <p className="mt-1.5 text-xs text-slate-400">{passwordRequirementsText}</p>
          )}
        </div>

        <FormField
          label="Confirm password"
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          value={values.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <PrimaryButton type="submit" isLoading={isLoading} className="mt-2">
          Create account
        </PrimaryButton>
      </form>

      <p className="mt-6 text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-forest-700 hover:text-forest-900">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
