import { useEffect, useRef, useState } from 'react';
import Loader from '../../components/common/Loader';
import AlertBanner from '../../components/common/AlertBanner';
import ProfileForm from '../../components/forms/ProfileForm';
import { profileService } from '../../services/profileService';
import { API_BASE_URL } from '../../utils/constants';

const initial = {
  fullName: '',
  college: '',
  branch: '',
  graduationYear: '',
  cgpa: '',
  skills: '',
  linkedinUrl: '',
  githubUrl: '',
};

const photoUrlFor = (relativePath) =>
  relativePath ? `${API_BASE_URL}/uploads/${relativePath}` : null;

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const fileInputRef = useRef(null);

  const loadProfile = async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      const data = await profileService.getMyProfile();
      setProfile(data);
    } catch (err) {
      setLoadError(err.response?.data?.message || 'Could not load your profile.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleSave = async (payload) => {
    const updated = await profileService.updateMyProfile(payload);
    setProfile(updated);
  };

  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setPhotoError('');
    setIsUploadingPhoto(true);
    try {
      const updated = await profileService.updateMyPhoto(file);
      setProfile(updated);
    } catch (err) {
      setPhotoError(err.response?.data?.message || 'Could not upload photo.');
    } finally {
      setIsUploadingPhoto(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  if (isLoading) return <Loader label="Loading your profile…" />;

  if (loadError) {
    return <AlertBanner message={loadError} />;
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl text-ink mb-1">My Profile</h1>
      <p className="text-slate-600 text-sm mb-8">
        Keep this up to date — companies and the resume analyzer both draw from it.
      </p>

      <div className="rounded-xl border border-border bg-paper p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-paper-dim border border-border overflow-hidden flex items-center justify-center">
            {profile?.profilePhotoUrl ? (
              <img
                src={photoUrlFor(profile.profilePhotoUrl)}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="font-display text-xl text-forest-700">
                {profile?.fullName?.[0]?.toUpperCase() || '?'}
              </span>
            )}
          </div>
          <div>
            <p className="font-medium text-ink">{profile?.fullName}</p>
            <p className="text-sm text-slate-400">{profile?.email}</p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploadingPhoto}
              className="mt-2 text-sm font-medium text-forest-700 hover:text-forest-900 disabled:opacity-50"
            >
              {isUploadingPhoto ? 'Uploading…' : 'Change photo'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </div>
        </div>
        {photoError && <p className="mt-3 text-xs text-danger">{photoError}</p>}
      </div>

      <div className="rounded-xl border border-border bg-paper p-6">
        <ProfileForm initialValues={{ ...initial, ...profile }} onSubmit={handleSave} />
      </div>
    </div>
  );
};

export default Profile;
