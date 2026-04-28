export type Job = {
  id: string;
  title: string;
  company: string;
  status: string;
  notes?: string;
  appliedDate: string;
  userId: string;
};

export type CreateJobInput = {
  title: string;
  company: string;
  status?: string;
  notes?: string;
};

export type JobsResponse = {
  data: Job[];
  meta: {
    total: number;
    page: number;
    lastPage: number;
  };
};
