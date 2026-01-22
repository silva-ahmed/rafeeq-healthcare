// GitHub upload script - pushes all project files to GitHub
import { Octokit } from '@octokit/rest';
import * as fs from 'fs';
import * as path from 'path';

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
    throw new Error('X_REPLIT_TOKEN not found');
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

async function getGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

function getAllFiles(dirPath: string, arrayOfFiles: string[] = []): string[] {
  const files = fs.readdirSync(dirPath);
  
  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    
    // Skip unwanted directories
    if (file === 'node_modules' || file === '.git' || file === 'dist' || file === '.cache' || file === '.replit' || file === 'replit.nix' || file === '.upm') {
      continue;
    }
    
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  }
  
  return arrayOfFiles;
}

async function main() {
  try {
    console.log("🔑 Connecting to GitHub...");
    const octokit = await getGitHubClient();
    
    const { data: user } = await octokit.users.getAuthenticated();
    console.log(`✅ Connected as: ${user.login}`);
    
    const owner = user.login;
    const repo = "rafeeq-healthcare";
    
    // Get all files
    console.log("\n📂 Collecting files...");
    const files = getAllFiles('.');
    console.log(`   Found ${files.length} files`);
    
    // Create blobs for all files
    console.log("\n📤 Uploading files to GitHub...");
    const blobs: { path: string; sha: string }[] = [];
    
    for (const filePath of files) {
      const relativePath = filePath.startsWith('./') ? filePath.slice(2) : filePath;
      const content = fs.readFileSync(filePath);
      const base64Content = content.toString('base64');
      
      try {
        const { data: blob } = await octokit.git.createBlob({
          owner,
          repo,
          content: base64Content,
          encoding: 'base64',
        });
        
        blobs.push({ path: relativePath, sha: blob.sha });
        process.stdout.write(`   ✓ ${relativePath}\n`);
      } catch (error: any) {
        console.error(`   ✗ ${relativePath}: ${error.message}`);
      }
    }
    
    // Create tree
    console.log("\n🌳 Creating tree...");
    const { data: tree } = await octokit.git.createTree({
      owner,
      repo,
      tree: blobs.map(blob => ({
        path: blob.path,
        mode: '100644',
        type: 'blob',
        sha: blob.sha,
      })),
    });
    
    // Create commit
    console.log("💾 Creating commit...");
    const { data: commit } = await octokit.git.createCommit({
      owner,
      repo,
      message: 'Initial commit: Rafeeq Healthcare Platform',
      tree: tree.sha,
    });
    
    // Update main branch reference
    console.log("🔗 Updating main branch...");
    try {
      await octokit.git.updateRef({
        owner,
        repo,
        ref: 'heads/main',
        sha: commit.sha,
        force: true,
      });
    } catch {
      // If main doesn't exist, create it
      await octokit.git.createRef({
        owner,
        repo,
        ref: 'refs/heads/main',
        sha: commit.sha,
      });
    }
    
    console.log("\n🎉 Success! Code pushed to GitHub!");
    console.log(`\n🔗 Repository: https://github.com/${owner}/${repo}`);
    
  } catch (error: any) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

main();
