const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const release = path.join(root, 'release');
const unpacked = path.join(release, 'win-unpacked');
const portable = path.join(release, '单词记忆纸-便携版');
const installerDir = path.join(release, '安装包');

function rimraf(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest, { skipNames = [] } = {}) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skipNames.includes(entry.name)) continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

/** 就地覆盖便携版程序文件，保留旁路 data/；部分文件被占用时跳过并汇总 */
function mergePortableInPlace(src, dest) {
  const skipped = [];
  function walk(fromDir, toDir) {
    ensureDir(toDir);
    for (const entry of fs.readdirSync(fromDir, { withFileTypes: true })) {
      const from = path.join(fromDir, entry.name);
      const to = path.join(toDir, entry.name);
      if (entry.isDirectory()) {
        walk(from, to);
        continue;
      }
      try {
        fs.copyFileSync(from, to);
      } catch (err) {
        skipped.push({ file: path.relative(dest, to), error: err.message || String(err) });
      }
    }
  }
  walk(src, dest);
  return skipped;
}

function moveSetupArtifacts() {
  ensureDir(installerDir);
  for (const name of fs.readdirSync(release)) {
    if (!/-Setup-.*\.exe$/i.test(name) && !/\.exe\.blockmap$/i.test(name)) continue;
    const from = path.join(release, name);
    const to = path.join(installerDir, name);
    if (fs.existsSync(to)) fs.rmSync(to, { force: true });
    fs.renameSync(from, to);
  }
}

function cleanupBuildJunk() {
  for (const name of ['builder-debug.yml', 'builder-effective-config.yaml']) {
    const file = path.join(release, name);
    if (fs.existsSync(file)) fs.rmSync(file, { force: true });
  }
  for (const name of fs.readdirSync(release)) {
    if (!name.startsWith('.portable-data-stash-')) continue;
    try {
      rimraf(path.join(release, name));
    } catch {
      // ignore
    }
  }
}

if (!fs.existsSync(unpacked)) {
  console.error('[finalize-dist] 未找到 release/win-unpacked，请先运行打包。');
  process.exit(1);
}

let restoredUserData = false;
const portableExisted = fs.existsSync(portable);

if (!portableExisted) {
  copyDir(unpacked, portable);
} else {
  // 不整夹删除：就地覆盖程序，始终保留 exe 旁 data/
  const skipped = mergePortableInPlace(unpacked, portable);
  restoredUserData = fs.existsSync(path.join(portable, 'data'));
  if (skipped.length) {
    console.warn('[finalize-dist] 部分文件被占用，未能覆盖（请关闭应用后重试）:');
    for (const item of skipped.slice(0, 8)) {
      console.warn('  -', item.file);
    }
    if (skipped.length > 8) console.warn(`  …另有 ${skipped.length - 8} 个`);
  }
}

try {
  rimraf(unpacked);
} catch {
  console.warn('[finalize-dist] win-unpacked 未能删除（可能仍被占用），可稍后手动删。');
}

moveSetupArtifacts();
cleanupBuildJunk();

console.log('[finalize-dist] 发布目录已整理:');
console.log('  便携版:', portable);
console.log('  安装包:', installerDir);
if (restoredUserData) console.log('  已保留原便携版用户数据: data/');
