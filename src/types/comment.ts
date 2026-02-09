export interface Comment {
    id: string;
    serviceSlug: string;
    name: string;
    email: string;
    message: string;
    date: string;
    status: 'pending' | 'approved' | 'rejected';
    isAdminReply?: boolean;
}
