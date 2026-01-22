// GitHub initialization script - creates initial commit then pushes all files
import { Octokit } from '@octokit/rest';
import * as fs from 'fs';
import * as path from 'path';

let connectionSettings: any;

async function getAccessToken() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) throw new Error('X_REPLIT_TOKEN not found');

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    { headers: { 'Accept': 'application/json', 'X_REPLIT_TOKEN': xReplitToken } }
  ).then(res => res.json()).then(data => data.items?.[0]);

  return connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;
}

async function getGitHubClient() {
  return new Octokit({ auth: await getAccessToken() });
}

function getAllFiles(dirPath: string, arrayOfFiles: string[] = []): string[] {
  const files = fs.readdirSync(dirPath);
  const skipDirs = ['node_modules', '.git', 'dist', '.cache', '.replit', 'replit.nix', '.upm', '.local', '.config'];
  
  for (const file of files) {
    if (skipDirs.includes(file)) continue;
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  }
  return arrayOfFiles;
}

async function main() {
  console.log("🔑 Connecting to GitHub...");
  const octokit = await getGitHubClient();
  const { data: user } = await octokit.users.getAuthenticated();
  console.log(`✅ Connected as: ${user.login}`);
  
  const owner = user.login;
  const repo = "rafeeq-healthcare";
  
  // Step 1: Create initial README to initialize repository
  console.log("\n📝 Initializing repository with README...");
  try {
    await octokit.repos.createOrUpdateFileContents({
      owner,
      repo,
      path: 'README.md',
      message: 'Initial commit',
      content: Buffer.from('# Rafeeq Healthcare Platform\n\nرفيق - منصة رعاية صحية عربية لدعم أطفال الشلل الدماغي وأسرهم\n\n## Features\n- Parent portal for managing children\'s therapy\n- Specialist portal for healthcare providers\n- Exercise library and tracking\n- Appointment scheduling\n- Medical reports\n').toString('base64'),
    });
    console.log("✅ Repository initialized");
  } catch (e: any) {
    if (e.status === 422) {
      console.log("ℹ️  Repository already initialized");
    } else throw e;
  }

  // Step 2: Get the latest commit SHA
  console.log("\n🔍 Getting latest commit...");
  const { data: ref } = await octokit.git.getRef({ owner, repo, ref: 'heads/main' });
  const latestCommitSha = ref.object.sha;
  
  const { data: commit } = await octokit.git.getCommit({ owner, repo, commit_sha: latestCommitSha });
  const baseTreeSha = commit.tree.sha;

  // Step 3: Collect and upload all files
  console.log("\n📂 Collecting files...");
  const files = getAllFiles('.');
  console.log(`   Found ${files.length} files`);
  
  console.log("\n📤 Creating file blobs...");
  const treeItems: { path: string; mode: '100644'; type: 'blob'; sha: string }[] = [];
  
  let uploaded = 0;
  for (const filePath of files) {
    const relativePath = filePath.startsWith('./') ? filePath.slice(2) : filePath;
    try {
      const content = fs.readFileSync(filePath);
      const { data: blob } = await octokit.git.createBlob({
        owner, repo,
        content: content.toString('base64'),
        encoding: 'base64',
      });
      treeItems.push({ path: relativePath, mode: '100644', type: 'blob', sha: blob.sha });
      uploaded++;
      if (uploaded % 20 === 0) console.log(`   Uploaded ${uploaded}/${files.length} files...`);
    } catch (e: any) {
      console.error(`   ✗ ${relativePath}: ${e.message}`);
    }
  }
  console.log(`   ✅ Uploaded ${uploaded} files`);

  // Step 4: Create new tree
  console.log("\n🌳 Creating tree...");
  const { data: newTree } = await octokit.git.createTree({
    owner, repo,
    base_tree: baseTreeSha,
    tree: treeItems,
  });

  // Step 5: Create commit
  console.log("💾 Creating commit...");
  const { data: newCommit } = await octokit.git.createCommit({
    owner, repo,
    message: 'Add Rafeeq Healthcare Platform source code',
    tree: newTree.sha,
    parents: [latestCommitSha],
  });

  // Step 6: Update branch reference
  console.log("🔗 Updating main branch...");
  await octokit.git.updateRef({
    owner, repo,
    ref: 'heads/main',
    sha: newCommit.sha,
  });

  console.log("\n🎉 Success! All code pushed to GitHub!");
  console.log(`\n🔗 Repository: https://github.com/${owner}/${repo}`);
}

main().catch(e => { console.error("❌ Error:", e.message); process.exit(1); });
