import { useQuery } from "@tanstack/react-query";
import redaxios from "redaxios";

export interface GitHubRepo {
  full_name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string;
  html_url: string;
  updated_at: string;
}

async function fetchGitHubRepo(repo: string): Promise<GitHubRepo> {
  const { data } = await redaxios.get<GitHubRepo>(
    `https://api.github.com/repos/${repo}`,
  );
  return data;
}

export function useGitHubRepo(repo: string) {
  return useQuery({
    queryKey: ["github-repo", repo],
    queryFn: () => fetchGitHubRepo(repo),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}
