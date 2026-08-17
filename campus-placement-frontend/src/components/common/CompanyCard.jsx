import { Link } from 'react-router-dom';
import Badge from '../common/Badge';

const CompanyCard = ({ company }) => {
  return (
    <Link
      to={`/companies/${company.id}`}
      className="block rounded-xl border border-border bg-paper p-5 hover:border-forest-500/50 hover:shadow-sm transition-all"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-lg text-ink truncate">{company.name}</p>
          <p className="text-sm text-slate-600 truncate">{company.role}</p>
        </div>
        {company.packageLpa != null && (
          <Badge variant="gold">{company.packageLpa} LPA</Badge>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {company.minCgpa != null && (
          <Badge variant="neutral">Min CGPA {company.minCgpa}</Badge>
        )}
        {company.requiredSkills && (
          <Badge variant="forest">
            {company.requiredSkills.split(',')[0].trim()}
            {company.requiredSkills.split(',').length > 1 && ' +more'}
          </Badge>
        )}
      </div>
    </Link>
  );
};

export default CompanyCard;
