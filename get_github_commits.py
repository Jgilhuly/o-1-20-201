#!/usr/bin/env python3
"""Fetch commits from last week using GitHub CLI"""
import subprocess
import json
import sys
from datetime import datetime, timedelta

def get_commits_with_gh():
    """Try to get commits using gh CLI"""
    try:
        # Use gh api to get commits from last week
        week_ago = (datetime.now() - timedelta(days=7)).isoformat()
        
        cmd = [
            'gh', 'api', 
            'repos/Jgilhuly/o-1-20-201/commits',
            '--jq', f'.[] | select(.commit.author.date > "{week_ago}") | {{sha: .sha[:7], message: .commit.message, author: .commit.author.name, date: .commit.author.date}}'
        ]
        
        result = subprocess.run(cmd, capture_output=True, text=True, check=True)
        
        if result.stdout.strip():
            commits = []
            for line in result.stdout.strip().split('\n'):
                if line.strip():
                    commits.append(json.loads(line))
            return commits
        return []
    except subprocess.CalledProcessError as e:
        print(f"GitHub CLI error: {e.stderr}", file=sys.stderr)
        return None
    except FileNotFoundError:
        print("GitHub CLI (gh) not found. Please install it: https://cli.github.com/", file=sys.stderr)
        return None
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        return None

def get_commits_with_git():
    """Fallback to git log"""
    try:
        cmd = ['git', 'log', '--since=1 week ago', '--pretty=format:%H|%an|%ad|%s', '--date=iso']
        result = subprocess.run(cmd, capture_output=True, text=True, check=True, cwd='/Users/jgilhuly/Documents/dev/daily/o-1-20-201')
        
        commits = []
        for line in result.stdout.strip().split('\n'):
            if line.strip():
                parts = line.split('|')
                if len(parts) >= 4:
                    commits.append({
                        'sha': parts[0][:7],
                        'author': parts[1],
                        'date': parts[2],
                        'message': parts[3]
                    })
        return commits
    except Exception as e:
        print(f"Git error: {e}", file=sys.stderr)
        return None

if __name__ == '__main__':
    commits = get_commits_with_gh()
    
    if commits is None:
        # Fallback to git
        commits = get_commits_with_git()
    
    if commits:
        print(f"Found {len(commits)} commits from the last week:\n")
        for commit in commits:
            print(f"{commit.get('sha', 'N/A')} - {commit.get('author', 'N/A')} - {commit.get('date', 'N/A')}")
            print(f"  {commit.get('message', 'N/A').split(chr(10))[0]}\n")
    elif commits == []:
        print("No commits found from the last week.")
    else:
        print("Unable to fetch commits. Please check your GitHub CLI setup or git configuration.")
