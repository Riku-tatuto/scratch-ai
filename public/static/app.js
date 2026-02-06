// Scratch AI Generator - Frontend Application

// State
let currentProject = null;
let referenceProject = null;

// Model configurations per provider
const MODELS = {
  gemini: [
    { value: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash (最新)' },
    { value: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro' },
    { value: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash' },
    { value: 'gemini-1.5-flash-8b', name: 'Gemini 1.5 Flash 8B' },
    { value: 'gemini-1.0-pro', name: 'Gemini 1.0 Pro' }
  ],
  openai: [
    { value: 'gpt-4o', name: 'GPT-4o (最新)' },
    { value: 'gpt-4o-mini', name: 'GPT-4o Mini' },
    { value: 'gpt-4-turbo', name: 'GPT-4 Turbo' },
    { value: 'gpt-4', name: 'GPT-4' },
    { value: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo' },
    { value: 'o1', name: 'o1' },
    { value: 'o1-mini', name: 'o1 Mini' }
  ],
  anthropic: [
    { value: 'claude-3-5-sonnet-20241022', name: 'Claude 3.5 Sonnet (最新)' },
    { value: 'claude-3-5-haiku-20241022', name: 'Claude 3.5 Haiku' },
    { value: 'claude-3-opus-20240229', name: 'Claude 3 Opus' },
    { value: 'claude-3-sonnet-20240229', name: 'Claude 3 Sonnet' },
    { value: 'claude-3-haiku-20240307', name: 'Claude 3 Haiku' }
  ]
};

// Templates
const TEMPLATES = {
  catMove: `スプライトが矢印キーで上下左右に動くプロジェクトを作成してください。
- 緑の旗がクリックされたら、ずっと以下を繰り返す
- 上矢印キーが押されたら、y座標を10ずつ変える
- 下矢印キーが押されたら、y座標を-10ずつ変える
- 左矢印キーが押されたら、x座標を-10ずつ変える
- 右矢印キーが押されたら、x座標を10ずつ変える`,
  
  bouncingBall: `画面内を跳ね回るボールのプロジェクトを作成してください。
- 変数「速度x」と「速度y」を作成（初期値5）
- 緑の旗がクリックされたら、ずっと以下を繰り返す
- x座標を速度xずつ、y座標を速度yずつ変える
- もし端に着いたら、跳ね返る
- 10歩動かす`,
  
  drawing: `ペンでお絵かきができるプロジェクトを作成してください。ペン拡張を使用。
- 緑の旗がクリックされたら、全部消す、ペンを下ろす
- ずっとマウスのポインターへ行く
- スペースキーが押されたら、全部消す
- クリックされたら色を変える`,
  
  clickGame: `クリックするとスコアが増えるゲームを作成してください。
- 変数「スコア」を作成
- 緑の旗がクリックされたら、スコアを0にする
- ずっと、ランダムな位置に移動して0.5秒待つ
- このスプライトがクリックされたら、スコアを1ずつ変えて「やったね！」と0.3秒言う`
};

// Default blank project
const BLANK_PROJECT = {
  targets: [
    {
      isStage: true,
      name: "Stage",
      variables: {},
      lists: {},
      broadcasts: {},
      blocks: {},
      comments: {},
      currentCostume: 0,
      costumes: [{
        assetId: "cd21514d0531fdffb22204e0ec5ed84a",
        name: "背景1",
        md5ext: "cd21514d0531fdffb22204e0ec5ed84a.svg",
        dataFormat: "svg",
        rotationCenterX: 240,
        rotationCenterY: 180
      }],
      sounds: [],
      volume: 100,
      layerOrder: 0,
      tempo: 60,
      videoTransparency: 50,
      videoState: "on"
    },
    {
      isStage: false,
      name: "Sprite1",
      variables: {},
      lists: {},
      broadcasts: {},
      blocks: {},
      comments: {},
      currentCostume: 0,
      costumes: [{
        assetId: "bcf454acf82e4504149f7ffe07081571",
        name: "コスチューム1",
        md5ext: "bcf454acf82e4504149f7ffe07081571.svg",
        dataFormat: "svg",
        rotationCenterX: 48,
        rotationCenterY: 50
      }],
      sounds: [],
      volume: 100,
      layerOrder: 1,
      visible: true,
      x: 0,
      y: 0,
      size: 100,
      direction: 90,
      draggable: false,
      rotationStyle: "all around"
    }
  ],
  monitors: [],
  extensions: [],
  meta: {
    semver: "3.0.0",
    vm: "0.2.0",
    agent: "Scratch AI Generator"
  }
};

// Default SVG assets
const DEFAULT_BACKDROP_SVG = '<svg version="1.1" width="480" height="360" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="480" height="360" fill="#ffffff"/></svg>';

const DEFAULT_SPRITE_SVG = '<svg version="1.1" width="96" height="100" viewBox="0 0 96 100" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="50" r="40" fill="#855CD6" stroke="#5E3F99" stroke-width="4"/></svg>';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initializeUI();
  loadSavedSettings();
  updateModelList();
  initializeBlocksList();
  setDefaultProject();
});

function initializeUI() {
  // Provider change
  document.getElementById('provider').addEventListener('change', (e) => {
    updateModelList();
    saveSettings();
  });

  // Model change
  document.getElementById('model').addEventListener('change', saveSettings);

  // API key change
  document.getElementById('apiKey').addEventListener('change', saveSettings);

  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tabId = e.target.closest('.tab-btn').dataset.tab;
      switchTab(tabId);
    });
  });

  // Generate button
  document.getElementById('generateBtn').addEventListener('click', generateProject);

  // Edit button
  document.getElementById('editBtn').addEventListener('click', editProject);

  // Format button
  document.getElementById('formatBtn').addEventListener('click', formatJson);

  // Validate button
  document.getElementById('validateBtn').addEventListener('click', validateJson);

  // Download buttons
  document.getElementById('downloadBtn').addEventListener('click', downloadSb3);
  document.getElementById('downloadJsonBtn').addEventListener('click', downloadJson);

  // Reference file upload
  document.getElementById('referenceFile').addEventListener('change', handleReferenceUpload);

  // Template buttons
  document.querySelectorAll('.template-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const templateId = e.target.closest('.template-btn').dataset.template;
      applyTemplate(templateId);
    });
  });

  // JSON editor change
  document.getElementById('jsonEditor').addEventListener('input', (e) => {
    try {
      currentProject = JSON.parse(e.target.value);
      updateProjectInfo();
      setEditorStatus('valid', '有効なJSON');
    } catch (err) {
      setEditorStatus('error', 'JSONエラー: ' + err.message);
    }
  });
}

function updateModelList() {
  const provider = document.getElementById('provider').value;
  const modelSelect = document.getElementById('model');
  const models = MODELS[provider] || [];
  
  modelSelect.innerHTML = models.map(m => 
    `<option value="${m.value}">${m.name}</option>`
  ).join('');

  // Restore saved model if available
  const savedModel = localStorage.getItem(`scratch_ai_model_${provider}`);
  if (savedModel) {
    modelSelect.value = savedModel;
  }
}

function saveSettings() {
  const provider = document.getElementById('provider').value;
  const model = document.getElementById('model').value;
  const apiKey = document.getElementById('apiKey').value;
  
  localStorage.setItem('scratch_ai_provider', provider);
  localStorage.setItem(`scratch_ai_model_${provider}`, model);
  if (apiKey) {
    localStorage.setItem(`scratch_ai_key_${provider}`, apiKey);
  }
}

function loadSavedSettings() {
  const provider = localStorage.getItem('scratch_ai_provider') || 'gemini';
  document.getElementById('provider').value = provider;
  
  updateModelList();
  
  const savedKey = localStorage.getItem(`scratch_ai_key_${provider}`);
  if (savedKey) {
    document.getElementById('apiKey').value = savedKey;
  }
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('border-blue-500', 'text-blue-400');
    btn.classList.add('border-transparent', 'text-gray-400');
  });
  
  document.querySelector(`[data-tab="${tabId}"]`).classList.add('border-blue-500', 'text-blue-400');
  document.querySelector(`[data-tab="${tabId}"]`).classList.remove('border-transparent', 'text-gray-400');
  
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  document.getElementById(`tab-${tabId}`).classList.add('active');
}

function setDefaultProject() {
  currentProject = JSON.parse(JSON.stringify(BLANK_PROJECT));
  updateEditor();
  updateProjectInfo();
}

function updateEditor() {
  document.getElementById('jsonEditor').value = JSON.stringify(currentProject, null, 2);
}

function updateProjectInfo() {
  if (!currentProject) {
    document.getElementById('projectInfo').innerHTML = '<p>プロジェクトがありません</p>';
    return;
  }
  
  const sprites = currentProject.targets?.filter(t => !t.isStage) || [];
  const stage = currentProject.targets?.find(t => t.isStage);
  const totalBlocks = currentProject.targets?.reduce((sum, t) => sum + Object.keys(t.blocks || {}).length, 0) || 0;
  const extensions = currentProject.extensions || [];
  
  document.getElementById('projectInfo').innerHTML = `
    <div class="space-y-1">
      <p><i class="fas fa-layer-group mr-2 text-blue-400"></i>スプライト: ${sprites.length}</p>
      <p><i class="fas fa-puzzle-piece mr-2 text-green-400"></i>ブロック: ${totalBlocks}</p>
      <p><i class="fas fa-plug mr-2 text-purple-400"></i>拡張機能: ${extensions.length > 0 ? extensions.join(', ') : 'なし'}</p>
      <p><i class="fas fa-palette mr-2 text-yellow-400"></i>背景: ${stage?.costumes?.length || 0}</p>
    </div>
  `;
}

function setEditorStatus(type, message) {
  const statusEl = document.getElementById('editorStatus');
  if (type === 'valid') {
    statusEl.innerHTML = `<span class="text-green-400"><i class="fas fa-check-circle mr-1"></i>${message}</span>`;
  } else if (type === 'error') {
    statusEl.innerHTML = `<span class="text-red-400"><i class="fas fa-exclamation-circle mr-1"></i>${message}</span>`;
  } else {
    statusEl.innerHTML = `<span class="text-gray-400">${message}</span>`;
  }
}

function showLoading(text = 'AIが生成中...') {
  document.getElementById('loadingText').textContent = text;
  document.getElementById('loadingOverlay').classList.remove('hidden');
}

function hideLoading() {
  document.getElementById('loadingOverlay').classList.add('hidden');
}

async function generateProject() {
  const prompt = document.getElementById('prompt').value.trim();
  const apiKey = document.getElementById('apiKey').value.trim();
  const provider = document.getElementById('provider').value;
  const model = document.getElementById('model').value;
  
  if (!prompt) {
    alert('プロンプトを入力してください');
    return;
  }
  
  if (!apiKey) {
    alert('APIキーを入力してください');
    return;
  }
  
  showLoading('AIがScratchプロジェクトを生成中...');
  
  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        apiKey,
        provider,
        model,
        referenceProject
      })
    });
    
    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error);
    }
    
    currentProject = data.project;
    updateEditor();
    updateProjectInfo();
    setEditorStatus('valid', '生成完了！');
  } catch (err) {
    alert('生成エラー: ' + err.message);
    setEditorStatus('error', 'エラー: ' + err.message);
  } finally {
    hideLoading();
  }
}

async function editProject() {
  const prompt = document.getElementById('prompt').value.trim();
  const apiKey = document.getElementById('apiKey').value.trim();
  const provider = document.getElementById('provider').value;
  const model = document.getElementById('model').value;
  
  if (!prompt) {
    alert('編集の指示を入力してください');
    return;
  }
  
  if (!apiKey) {
    alert('APIキーを入力してください');
    return;
  }
  
  if (!currentProject) {
    alert('編集するプロジェクトがありません');
    return;
  }
  
  showLoading('AIがプロジェクトを編集中...');
  
  try {
    const response = await fetch('/api/edit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        apiKey,
        provider,
        model,
        currentProject
      })
    });
    
    const data = await response.json();
    
    if (data.error) {
      throw new Error(data.error);
    }
    
    currentProject = data.project;
    updateEditor();
    updateProjectInfo();
    setEditorStatus('valid', '編集完了！');
  } catch (err) {
    alert('編集エラー: ' + err.message);
    setEditorStatus('error', 'エラー: ' + err.message);
  } finally {
    hideLoading();
  }
}

function formatJson() {
  try {
    const parsed = JSON.parse(document.getElementById('jsonEditor').value);
    document.getElementById('jsonEditor').value = JSON.stringify(parsed, null, 2);
    currentProject = parsed;
    setEditorStatus('valid', '整形完了');
  } catch (err) {
    setEditorStatus('error', '整形失敗: ' + err.message);
  }
}

function validateJson() {
  try {
    const parsed = JSON.parse(document.getElementById('jsonEditor').value);
    
    // Basic validation
    const errors = [];
    
    if (!parsed.targets || !Array.isArray(parsed.targets)) {
      errors.push('targets配列がありません');
    } else {
      const hasStage = parsed.targets.some(t => t.isStage);
      if (!hasStage) {
        errors.push('ステージがありません');
      }
    }
    
    if (!parsed.meta) {
      errors.push('metaオブジェクトがありません');
    }
    
    if (errors.length > 0) {
      setEditorStatus('error', '検証エラー: ' + errors.join(', '));
    } else {
      setEditorStatus('valid', '検証OK: 有効なプロジェクト構造');
    }
  } catch (err) {
    setEditorStatus('error', 'JSON構文エラー: ' + err.message);
  }
}

async function downloadSb3() {
  if (!currentProject) {
    alert('ダウンロードするプロジェクトがありません');
    return;
  }
  
  try {
    const zip = new JSZip();
    
    // Add project.json
    zip.file('project.json', JSON.stringify(currentProject));
    
    // Add default assets
    const backdropSvg = DEFAULT_BACKDROP_SVG;
    const spriteSvg = DEFAULT_SPRITE_SVG;
    
    // Check and add required assets
    const addedAssets = new Set();
    
    for (const target of currentProject.targets) {
      for (const costume of (target.costumes || [])) {
        if (costume.md5ext && !addedAssets.has(costume.md5ext)) {
          addedAssets.add(costume.md5ext);
          
          // Use appropriate default SVG
          if (target.isStage) {
            zip.file(costume.md5ext, backdropSvg);
          } else {
            zip.file(costume.md5ext, spriteSvg);
          }
        }
      }
      
      for (const sound of (target.sounds || [])) {
        if (sound.md5ext && !addedAssets.has(sound.md5ext)) {
          addedAssets.add(sound.md5ext);
          // Add empty audio placeholder (Scratch will handle missing audio gracefully)
        }
      }
    }
    
    // Generate and download
    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scratch_project.sb3';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setEditorStatus('valid', 'SB3ファイルをダウンロードしました');
  } catch (err) {
    alert('ダウンロードエラー: ' + err.message);
  }
}

function downloadJson() {
  if (!currentProject) {
    alert('ダウンロードするプロジェクトがありません');
    return;
  }
  
  const blob = new Blob([JSON.stringify(currentProject, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'project.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  setEditorStatus('valid', 'JSONファイルをダウンロードしました');
}

async function handleReferenceUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  try {
    const zip = await JSZip.loadAsync(file);
    const projectJson = await zip.file('project.json')?.async('string');
    
    if (!projectJson) {
      throw new Error('project.jsonが見つかりません');
    }
    
    referenceProject = JSON.parse(projectJson);
    
    document.getElementById('referenceInfo').classList.remove('hidden');
    document.getElementById('refFileName').textContent = file.name;
    
    alert('参考ファイルを読み込みました。生成時にAIが参考にします。');
  } catch (err) {
    alert('ファイル読み込みエラー: ' + err.message);
  }
}

function clearReference() {
  referenceProject = null;
  document.getElementById('referenceInfo').classList.add('hidden');
  document.getElementById('referenceFile').value = '';
}

function applyTemplate(templateId) {
  const template = TEMPLATES[templateId];
  if (template) {
    document.getElementById('prompt').value = template;
    switchTab('generate');
  }
}

function initializeBlocksList() {
  if (!window.SCRATCH_BLOCKS_DATA) return;
  
  const container = document.getElementById('blocksList');
  let html = '';
  
  for (const [categoryKey, category] of Object.entries(window.SCRATCH_BLOCKS_DATA.blocks)) {
    html += `
      <div class="mb-3">
        <h4 class="font-semibold text-sm mb-1 px-2 py-1 rounded category-${categoryKey} text-white">
          ${category.category}
        </h4>
        <div class="space-y-1">
    `;
    
    for (const block of category.blocks) {
      html += `
        <div class="block-item text-xs bg-gray-700 rounded px-2 py-1" 
             title="${block.opcode}"
             onclick="insertBlockToPrompt('${block.opcode}', '${block.text}')">
          <span class="opacity-60">${block.opcode}</span><br>
          <span>${block.text}</span>
        </div>
      `;
    }
    
    html += '</div></div>';
  }
  
  container.innerHTML = html;
}

function insertBlockToPrompt(opcode, text) {
  const promptEl = document.getElementById('prompt');
  const insertion = `\n- ${text} (opcode: ${opcode})`;
  promptEl.value += insertion;
  promptEl.focus();
  switchTab('generate');
}

// Make function available globally
window.insertBlockToPrompt = insertBlockToPrompt;
window.clearReference = clearReference;
