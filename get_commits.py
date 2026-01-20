#!/usr/bin/env python3
import subprocess
import json
from datetime import datetime, timedelta
import sys

# Try to use gh CLI first
try:
    # Get commits from last week
    week_ago = (datetime.now() - timedelta(days=7)).isoformat()
    
    # Use gh to get commits
    result = subprocess.run(
        ['gh', 'api', 'repos/Jgilhuly/o-1-20-201/commits', 
         '--jq', '.[] | select(.commit.author.date > "' + week_ago + '") | {sha: .sha, message: .commit.message, author: .commit.author.name, date: .commit.author.date}'],
        capture_output=True,
        text=True,
        check=False
    )
    
    if result.returncode == 0 and result.stdout.strip():
        print(result.stdout)
    else:
        # Fallback to git log
        git_result = subprocess.run(
            ['git', 'log', '--since=1 week ago', '--pretty=format:%H|%an|%ad|%s', '--date=iso'],
            capture_output=True,
            text=True,
            cwd='/Users/jgilhuly/Documents/dev/daily/o-1-20-201'
        )
        print(git_result.stdout)
        
except Exception as e:
    print(f"Error: {e}", file=sys.stderr)
    sys.exit(1)
