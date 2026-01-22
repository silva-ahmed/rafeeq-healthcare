// GitHub integration script
import { Octokit } from '@octokit/rest';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

async function main() {
  try {
    console.log("🔑 Getting GitHub client...");
    const octokit = await getUncachableGitHubClient();
    
    // Get authenticated user
    const { data: user } = await octokit.users.getAuthenticated();
    console.log(`✅ Connected as: ${user.login}`);
    
    // Create repository
    const repoName = "rafeeq-healthcare";
    console.log(`📦 Creating repository: ${repoName}...`);
    
    try {
      await octokit.repos.createForAuthenticatedUser({
        name: repoName,
        description: "رفيق - منصة رعاية صحية عربية لدعم أطفال الشلل الدماغي وأسرهم",
        private: false,
        auto_init: false,
      });
      console.log(`✅ Repository created: https://github.com/${user.login}/${repoName}`);
    } catch (error: any) {
      if (error.status === 422) {
        console.log(`ℹ️  Repository already exists: https://github.com/${user.login}/${repoName}`);
      } else {
        throw error;
      }
    }

    console.log("\n📋 Next steps:");
    console.log(`   1. Run: git remote add origin https://github.com/${user.login}/${repoName}.git`);
    console.log(`   2. Run: git push -u origin main`);
    console.log(`\n🔗 Repository URL: https://github.com/${user.login}/${repoName}`);
    
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

main();
