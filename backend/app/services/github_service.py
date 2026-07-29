import json
import urllib.request
from typing import Optional

class GitHubService:
    @staticmethod
    def fetch_user_profile(username: str) -> Optional[dict]:
        if not username:
            return None
        url = f"https://api.github.com/users/{username}"
        headers = {"User-Agent": "FastAPI-Portfolio-App"}
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as response:
                return json.loads(response.read().decode())
        except Exception as e:
            print(f"Error fetching GitHub profile: {e}")
            return None

    @staticmethod
    def fetch_user_repos(username: str) -> Optional[list]:
        if not username:
            return None
        url = f"https://api.github.com/users/{username}/repos?sort=updated&per_page=10"
        headers = {"User-Agent": "FastAPI-Portfolio-App"}
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as response:
                return json.loads(response.read().decode())
        except Exception as e:
            print(f"Error fetching GitHub repos: {e}")
            return None
