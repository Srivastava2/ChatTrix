import React, { useState, useEffect } from 'react';
import { User, Mail, Image, Check } from 'lucide-react';
import Modal from '../common/Modal';
import Avatar from '../common/Avatar';
import Input from '../common/Input';
import { useAuth } from '../../context/AuthContext';

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
];

const ProfileModal = ({ isOpen, onClose }) => {
  const { user, updateProfile } = useAuth();

  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [profilepic, setProfilepic] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFirstname(user.firstname || '');
      setLastname(user.lastname || '');
      setProfilepic(user.profilepic || '');
    }
  }, [user, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firstname.trim()) return;

    setIsLoading(true);
    const res = await updateProfile({
      firstname: firstname.trim(),
      lastname: lastname.trim(),
      profilepic: profilepic.trim(),
    });
    setIsLoading(false);

    if (res.success) {
      onClose();
    }
  };

  const currentFullName = `${firstname} ${lastname}`.trim() || user?.email || 'User';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Profile"
      description="Your name and photo"
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Avatar Preview & Selection */}
        <div className="flex flex-col items-center text-center">
          <Avatar
            name={currentFullName}
            src={profilepic}
            size="xl"
            className="mb-3"
          />
          <span className="text-xs font-semibold text-[#667781] dark:text-[#8696a0] mb-2">
            Choose a preset photo
          </span>
          <div className="flex items-center gap-2 overflow-x-auto p-1 max-w-full">
            {PRESET_AVATARS.map((url, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setProfilepic(url)}
                className={`relative w-9 h-9 rounded-full overflow-hidden ring-2 transition-all ${
                  profilepic === url
                    ? 'ring-[#00a884] scale-105'
                    : 'ring-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <img src={url} alt={`Preset ${i}`} className="w-full h-full object-cover" />
                {profilepic === url && (
                  <div className="absolute inset-0 bg-[#00a884]/40 flex items-center justify-center text-white">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="First Name"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            required
            icon={User}
          />
          <Input
            label="Last Name"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
          />
        </div>

        <Input
          label="Email Address"
          value={user?.email || ''}
          disabled
          helperText="Email cannot be changed"
          icon={Mail}
        />

        <Input
          label="Custom Profile Picture URL"
          placeholder="https://example.com/avatar.jpg"
          value={profilepic}
          onChange={(e) => setProfilepic(e.target.value)}
          icon={Image}
        />

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-[#54656f] dark:text-[#aebac1] hover:bg-black/5 dark:hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-[#008069] hover:bg-[#00a884] text-white shadow-sm"
          >
            {isLoading ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProfileModal;
