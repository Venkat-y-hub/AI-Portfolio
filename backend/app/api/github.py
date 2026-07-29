from fastapi import APIRouter, HTTPException
from ..config import settings
from ..services.github_service import GitHubService

router = APIRouter(prefix="/github", tags=["github"])

@router.get("/profile")
def get_profile():
    username = settings.GITHUB_USERNAME or "venkat-y"
    profile = GitHubService.fetch_user_profile(username)
    if not profile:
        raise HTTPException(status_code=404, detail="Failed to retrieve GitHub profile")
    return profile

@router.get("/repos")
def get_repos():
    username = settings.GITHUB_USERNAME or "venkat-y"
    repos = GitHubService.fetch_user_repos(username)
    if not repos:
        raise HTTPException(status_code=404, detail="Failed to retrieve GitHub repositories")
    return repos
