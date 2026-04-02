import { api } from './api';
import type { User } from '../models/user.model';
import type { Repo } from '../models/repo.model';
import { UserSchema } from '../models/user.model';
import { RepoSchema } from '../models/repo.model';

export const searchUser = async (username: string): Promise<User> => {
  const response = await api.get(`/users/${username}`);
  return UserSchema.parse(response.data);
};

export const fetchUserRepos = async (
  username: string,
  page: number = 1,
  sort: string = 'created',
  perPage: number = 10
): Promise<Repo[]> => {
  const response = await api.get(`/users/${username}/repos`, {
    params: {
      page,
      per_page: perPage,
      sort,
      direction: 'desc',
    },
  });
  return RepoSchema.array().parse(response.data);
};