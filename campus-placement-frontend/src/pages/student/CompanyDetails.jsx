import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import Badge from '../../components/common/Badge';
import { companyService } from '../../services/companyService';

const DetailRow = ({ label, value }) => {
  if (value === null || value === undefined || value === '') return null;
  return (
    <div className="flex justify-between gap-6 py-3 border-b border-border last:border-0">
      <span className="text-sm text-slate-400">{label}</span>
      <span className="text-sm text-ink font-medium text-right">{value}</span>
    </div>
  );
};

const CompanyDetails = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isCurrent = true;
    const load = async () => {
      setIsLoading(true);
      setLoadError('');
      try {
        const data = await companyService.getCompanyById(id);
        if (isCurrent) setCompany(data);
      } catch (err) {
        if (isCurrent) {
          setLoadError(err.response?.data?.message || 'Could not load this company.');
        }
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };
    load();
    return () => {
      isCurrent = false;
    };
  }, [id]);

  if (isLoading) return <Loader label="Loading company…" />;
  if (loadError) return <AlertBanner message={loadError} />;
  if (!company) return null;

  const skills = company.requiredSkills
    ? company.requiredSkills.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  return (
    <div className="max-w-3xl">
      <Link to="/companies" className="text-sm text-forest-700 hover:text-forest-900 mb-4 inline-block">
        ← Back to companies
      </Link>

      <div className="rounded-xl border border-border bg-paper p-6 mb-6">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div>
            <h1 className="font-display text-2xl text-ink">{company.name}</h1>
            <p className="text-slate-600">{company.role}</p>
          </div>
          {company.packageLpa != null && <Badge variant="gold">{company.packageLpa} LPA</Badge>}
        </div>

        {company.officialWebsite && (
          <a
            href={company.officialWebsite}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-forest-700 hover:text-forest-900"
          >
            Visit official website ↗
          </a>
        )}
      </div>

      {skills.length > 0 && (
        <div className="rounded-xl border border-border bg-paper p-6 mb-6">
          <p className="font-display text-lg text-ink mb-3">Required skills</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill} variant="forest">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-xl border border-border bg-paper p-6 mb-6">
        <p className="font-display text-lg text-ink mb-2">Eligibility & package</p>
        <DetailRow label="Minimum CGPA" value={company.minCgpa} />
        <DetailRow label="Package" value={company.packageLpa != null ? `${company.packageLpa} LPA` : null} />
        <DetailRow
          label="Internship stipend"
          value={company.internshipStipend != null ? `₹${company.internshipStipend}/month` : null}
        />
      </div>

      {company.recruitmentProcess && (
        <div className="rounded-xl border border-border bg-paper p-6">
          <p className="font-display text-lg text-ink mb-2">Recruitment process</p>
          <p className="text-sm text-slate-600 whitespace-pre-line">{company.recruitmentProcess}</p>
        </div>
      )}
    </div>
  );
};

export default CompanyDetails;
