import { useEffect, useState } from 'react';
import SearchBar from '../../components/common/SearchBar';
import Pagination from '../../components/common/Pagination';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import CompanyCard from '../../components/common/CompanyCard';
import { companyService } from '../../services/companyService';
import { useDebounce } from '../../hooks/useDebounce';
import { usePagination } from '../../hooks/usePagination';

const Companies = () => {
  const [search, setSearch] = useState('');
  const [minPackage, setMinPackage] = useState('');
  const [eligibleOnly, setEligibleOnly] = useState(false);
  const [myCgpa, setMyCgpa] = useState('');

  const [result, setResult] = useState({ content: [], totalPages: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const debouncedSearch = useDebounce(search);
  const debouncedMinPackage = useDebounce(minPackage);
  const { page, size, nextPage, prevPage, goToPage, resetPage } = usePagination(0, 9);

  useEffect(() => {
    resetPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, debouncedMinPackage, eligibleOnly]);

  useEffect(() => {
    let isCurrent = true;

    const load = async () => {
      setIsLoading(true);
      setLoadError('');
      try {
        const data = await companyService.getCompanies({
          search: debouncedSearch || undefined,
          minPackage: debouncedMinPackage || undefined,
          maxCgpaRequired: eligibleOnly && myCgpa ? myCgpa : undefined,
          page,
          size,
        });
        if (isCurrent) setResult(data);
      } catch (err) {
        if (isCurrent) {
          setLoadError(err.response?.data?.message || 'Could not load companies.');
        }
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    load();
    return () => {
      isCurrent = false;
    };
  }, [debouncedSearch, debouncedMinPackage, eligibleOnly, myCgpa, page, size]);

  return (
    <div>
      <h1 className="font-display text-2xl text-ink mb-1">Companies</h1>
      <p className="text-slate-600 text-sm mb-6">
        Browse recruiting companies for this placement season.
      </p>

      <div className="grid sm:grid-cols-[1fr_auto_auto] gap-3 mb-6">
        <SearchBar value={search} onChange={setSearch} placeholder="Search by company or role…" />
        <input
          type="number"
          min="0"
          value={minPackage}
          onChange={(e) => setMinPackage(e.target.value)}
          placeholder="Min package (LPA)"
          className="rounded-lg border border-border bg-paper px-3.5 py-2.5 text-sm text-ink
            placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-forest-500/40 focus:border-forest-500 sm:w-44"
        />
        <label className="flex items-center gap-2 rounded-lg border border-border bg-paper px-3.5 text-sm text-ink whitespace-nowrap">
          <input
            type="checkbox"
            checked={eligibleOnly}
            onChange={(e) => setEligibleOnly(e.target.checked)}
            className="accent-forest-700"
          />
          Eligible for me
          {eligibleOnly && (
            <input
              type="number"
              step="0.01"
              min="0"
              max="10"
              value={myCgpa}
              onChange={(e) => setMyCgpa(e.target.value)}
              placeholder="CGPA"
              className="w-16 border-l border-border pl-2 py-2.5 focus:outline-none"
            />
          )}
        </label>
      </div>

      <AlertBanner message={loadError} />

      {isLoading ? (
        <Loader label="Loading companies…" />
      ) : result.content.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-paper px-6 py-16 text-center">
          <p className="font-display text-lg text-ink mb-1">No companies found</p>
          <p className="text-slate-600 text-sm">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {result.content.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
          <Pagination
            page={page}
            totalPages={result.totalPages}
            onPrev={prevPage}
            onNext={() => nextPage(result.totalPages)}
            onGoTo={goToPage}
          />
        </>
      )}
    </div>
  );
};

export default Companies;
