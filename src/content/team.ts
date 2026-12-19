export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo?: string;
  linkedin?: string;
  isFounder?: boolean;
}

// Add real founder and team members here with verified photos in /public/team/.
// Anyone without a photo is hidden automatically.
export const teamMembers: readonly TeamMember[] = [];

export function getVisibleTeamMembers(): readonly TeamMember[] {
  return teamMembers.filter((member) => Boolean(member.photo && member.photo.trim().length > 0));
}
