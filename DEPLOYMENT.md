# Deployment after your approval
1. Review all text, images and licenses. Use an empty GitHub repository. From this directory run:
    git init
    git add .
    git status
    git commit -m "FutureFrame 2027"
    git branch -M main
    git remote add origin https://github.com/YOUR_ACCOUNT/YOUR_REPOSITORY.git
    git push -u origin main
2. Vercel > Add New > Project > Import the repository. Choose Vite, root containing package.json, npm ci, npm run build and dist. Keep api/ at the repository root. Set Node 24. Start without secrets.
3. For optional assisted features add the server variables from .env.example in project settings and redeploy. Set spending limits and abuse protection first. The function limiter is per warm instance only. Never use a VITE_ prefix for keys.
4. Check Production access from a signed-out browser and phone. Confirm photos, goal dialogs, simulator, manual creation, download and refresh. Use the root URL for judges. Set an absolute og:image and canonical with your final domain before sharing. Do not share a preview requiring login.
