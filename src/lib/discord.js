const CDN = "https://cdn.discordapp.com";

export function avatarUrl(user) {
  if (!user) return null;
  if (!user.avatar) return `${CDN}/embed/avatars/${Number((BigInt(user.id) >> 22n) % 6n)}.png`;
  const ext = user.avatar.startsWith("a_") ? "gif" : "png";
  return `${CDN}/avatars/${user.id}/${user.avatar}.${ext}?size=512`;
}
