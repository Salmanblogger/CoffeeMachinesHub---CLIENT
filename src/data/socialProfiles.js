// Official Coffee Machines Hub profiles. Admin Content can override a URL;
// an empty Admin value falls back to these defaults.

export const DEFAULT_SOCIALS = {
  instagram: 'https://www.instagram.com/coffeemachineshub/',
  facebook: 'https://www.facebook.com/profile.php?id=61572351976078',
  youtube: '',
  twitter: '',
};

export const isSocialProfileUrl = (url) =>
  !!url && /^https?:\/\/[^/\s]+\/[^\s]+/i.test(String(url).trim());

export const resolveSocials = (saved) => ({
  instagram: isSocialProfileUrl(saved?.instagram) ? String(saved.instagram).trim() : DEFAULT_SOCIALS.instagram,
  facebook: isSocialProfileUrl(saved?.facebook) ? String(saved.facebook).trim() : DEFAULT_SOCIALS.facebook,
  youtube: isSocialProfileUrl(saved?.youtube) ? String(saved.youtube).trim() : '',
  twitter: isSocialProfileUrl(saved?.twitter) ? String(saved.twitter).trim() : '',
});

export const socialSameAs = (saved) => {
  const socials = resolveSocials(saved);
  return [socials.instagram, socials.facebook, socials.youtube, socials.twitter].filter(Boolean);
};
