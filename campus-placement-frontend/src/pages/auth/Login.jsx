import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import FormField from '../../components/common/FormField';
import PrimaryButton from '../../components/common/PrimaryButton';
import AlertBanner from '../../components/common/AlertBanner';
import { useAuth } from '../../hooks/useAuth';
import { validateLoginForm } from '../../utils/validators';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ email: '', password: '' });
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

    const validationErrors = validateLoginForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    try {
      await login(values);
      const redirectTo = location.state?.from?.pathname || '/dashboard';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Could not sign you in. Check your credentials and try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout heading="Welcome back" subheading="Sign in to continue tracking your placements.">
      <AlertBanner message={serverError} />

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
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

        <FormField
          label="Password"
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />

        <PrimaryButton type="submit" isLoading={isLoading} className="mt-2">
          Sign in
        </PrimaryButton>
      </form>

      <p className="mt-6 text-sm text-slate-600">
        New here?{' '}
        <Link to="/register" className="font-medium text-forest-700 hover:text-forest-900">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
