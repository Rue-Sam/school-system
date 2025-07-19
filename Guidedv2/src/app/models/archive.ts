export interface Archive {
  archiveId: number;
  userId: string;
  archiveDate: string;
  archivedBy: string;

  user: {
    userId: string;
    userName: string;
    email: string;
    profilePicture?: string;
  };
}
