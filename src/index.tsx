import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use('/api/*', cors())

// AI System Prompt for Scratch Project Generation
const SCRATCH_SYSTEM_PROMPT = `あなたはScratch 3.0プロジェクト生成の専門家です。ユーザーの要望に基づいて、完全で有効なScratchプロジェクトのJSONを生成します。

## SB3ファイル構造

sb3ファイルはZIPアーカイブで、主にproject.jsonを含みます。

## project.json構造

\`\`\`json
{
  "targets": [ステージとスプライトの配列],
  "monitors": [変数モニターの配列],
  "extensions": [使用する拡張機能ID配列],
  "meta": { "semver": "3.0.0", "vm": "0.2.0", "agent": "AI Generator" }
}
\`\`\`

## Target構造（ステージ/スプライト）

共通プロパティ:
- isStage: boolean (ステージならtrue)
- name: string (ステージは"Stage")
- variables: { [id]: [name, value, isCloud?] }
- lists: { [id]: [name, [values]] }
- broadcasts: { [id]: name }
- blocks: { [blockId]: blockObject }
- currentCostume: number
- costumes: Asset[]
- sounds: Asset[]
- volume: 0-100
- layerOrder: number

スプライト専用:
- visible: boolean
- x, y: number (-240~240, -180~180)
- size: number (%)
- direction: number (度)
- draggable: boolean
- rotationStyle: "all around" | "left-right" | "don't rotate"

## Block構造

\`\`\`json
{
  "opcode": "motion_movesteps",
  "next": "次のブロックID" | null,
  "parent": "親ブロックID" | null,
  "inputs": { "STEPS": [1, [4, "10"]] },
  "fields": {},
  "shadow": false,
  "topLevel": true,
  "x": 100,
  "y": 100
}
\`\`\`

## Input形式

- [1, value]: シャドウのみ
- [2, blockId]: 入力ブロック
- [3, blockId, shadowValue]: 入力とシャドウ両方

## Primitive値（配列形式）

- [4, "値"]: Number
- [5, "値"]: Positive Number
- [6, "値"]: Positive Integer
- [7, "値"]: Integer
- [8, "値"]: Angle
- [9, "#RRGGBB"]: Color
- [10, "文字列"]: String
- [11, "name", "id"]: Broadcast
- [12, "name", "id"]: Variable
- [13, "name", "id"]: List

## 利用可能なブロック (主要なもの)

### 動き (motion)
- motion_movesteps: () 歩動かす - inputs: {STEPS: number}
- motion_turnright: 右に () 度回す - inputs: {DEGREES: number}
- motion_turnleft: 左に () 度回す - inputs: {DEGREES: number}
- motion_goto: () へ行く - inputs: {TO: menu}
- motion_gotoxy: x:() y:() へ行く - inputs: {X: number, Y: number}
- motion_glidesecstoxy: () 秒でx:() y:() へ - inputs: {SECS, X, Y: number}
- motion_pointindirection: () 度に向ける - inputs: {DIRECTION: angle}
- motion_pointtowards: () へ向ける - inputs: {TOWARDS: menu}
- motion_changexby: x座標を () ずつ変える - inputs: {DX: number}
- motion_setx: x座標を () にする - inputs: {X: number}
- motion_changeyby: y座標を () ずつ変える - inputs: {DY: number}
- motion_sety: y座標を () にする - inputs: {Y: number}
- motion_ifonedgebounce: もし端に着いたら、跳ね返る
- motion_setrotationstyle: 回転方法を () に - fields: {STYLE}
- motion_xposition: x座標 (reporter)
- motion_yposition: y座標 (reporter)
- motion_direction: 向き (reporter)

### 見た目 (looks)
- looks_sayforsecs: () と () 秒言う - inputs: {MESSAGE: string, SECS: number}
- looks_say: () と言う - inputs: {MESSAGE: string}
- looks_thinkforsecs: () と () 秒考える
- looks_think: () と考える
- looks_switchcostumeto: コスチュームを () に
- looks_nextcostume: 次のコスチュームにする
- looks_switchbackdropto: 背景を () に
- looks_nextbackdrop: 次の背景にする
- looks_changesizeby: 大きさを () ずつ変える
- looks_setsizeto: 大きさを () %に
- looks_changeeffectby: () 効果を () ずつ変える - fields: {EFFECT}
- looks_seteffectto: () 効果を () に
- looks_cleargraphiceffects: 画像効果をなくす
- looks_show: 表示する
- looks_hide: 隠す
- looks_gotofrontback: () 層に移動 - fields: {FRONT_BACK}
- looks_goforwardbackwardlayers: () 層移動
- looks_costumenumbername: コスチュームの () (reporter)
- looks_backdropnumbername: 背景の () (reporter)
- looks_size: 大きさ (reporter)

### 音 (sound)
- sound_playuntildone: () の音を鳴らす（終わるまで）
- sound_play: () の音を鳴らす
- sound_stopallsounds: すべての音を止める
- sound_changeeffectby: () 効果を () ずつ変える
- sound_seteffectto: () 効果を () に
- sound_cleareffects: 音の効果をなくす
- sound_changevolumeby: 音量を () ずつ変える
- sound_setvolumeto: 音量を () %に
- sound_volume: 音量 (reporter)

### イベント (event)
- event_whenflagclicked: 緑の旗がクリックされたとき (hat)
- event_whenkeypressed: () キーが押されたとき (hat) - fields: {KEY_OPTION}
- event_whenthisspriteclicked: このスプライトがクリックされたとき (hat)
- event_whenbackdropswitchesto: 背景が () になったとき (hat)
- event_whengreaterthan: () > () のとき (hat)
- event_whenbroadcastreceived: () を受け取ったとき (hat)
- event_broadcast: () を送る
- event_broadcastandwait: () を送って待つ

### 制御 (control)
- control_wait: () 秒待つ - inputs: {DURATION: number}
- control_repeat: () 回繰り返す - inputs: {TIMES: number, SUBSTACK: stack}
- control_forever: ずっと - inputs: {SUBSTACK: stack}
- control_if: もし () なら - inputs: {CONDITION: boolean, SUBSTACK: stack}
- control_if_else: もし () なら...でなければ - inputs: {CONDITION, SUBSTACK, SUBSTACK2}
- control_wait_until: () まで待つ
- control_repeat_until: () まで繰り返す
- control_stop: () を止める - fields: {STOP_OPTION}
- control_start_as_clone: クローンされたとき (hat)
- control_create_clone_of: () のクローンを作る
- control_delete_this_clone: このクローンを削除する

### 調べる (sensing)
- sensing_touchingobject: () に触れた (boolean)
- sensing_touchingcolor: () 色に触れた (boolean)
- sensing_coloristouchingcolor: () 色が () 色に触れた (boolean)
- sensing_distanceto: () までの距離 (reporter)
- sensing_askandwait: () と聞いて待つ
- sensing_answer: 答え (reporter)
- sensing_keypressed: () キーが押された (boolean)
- sensing_mousedown: マウスが押された (boolean)
- sensing_mousex: マウスのx座標 (reporter)
- sensing_mousey: マウスのy座標 (reporter)
- sensing_setdragmode: ドラッグモードを () に
- sensing_loudness: 音量 (reporter)
- sensing_timer: タイマー (reporter)
- sensing_resettimer: タイマーをリセット
- sensing_of: () の () (reporter)
- sensing_current: 現在の () (reporter)
- sensing_dayssince2000: 2000年からの日数 (reporter)
- sensing_username: ユーザー名 (reporter)

### 演算 (operator)
- operator_add: () + () (reporter)
- operator_subtract: () - () (reporter)
- operator_multiply: () * () (reporter)
- operator_divide: () / () (reporter)
- operator_random: () から () までの乱数 (reporter)
- operator_gt: () > () (boolean)
- operator_lt: () < () (boolean)
- operator_equals: () = () (boolean)
- operator_and: () かつ () (boolean)
- operator_or: () または () (boolean)
- operator_not: () ではない (boolean)
- operator_join: () と () (reporter)
- operator_letter_of: () 番目の文字 (reporter)
- operator_length: () の長さ (reporter)
- operator_contains: () に () が含まれる (boolean)
- operator_mod: () を () で割った余り (reporter)
- operator_round: () を四捨五入 (reporter)
- operator_mathop: () の () (reporter) - fields: {OPERATOR: abs/floor/ceiling/sqrt/sin/cos/tan/asin/acos/atan/ln/log/e ^/10 ^}

### 変数 (data)
- data_setvariableto: () を () にする
- data_changevariableby: () を () ずつ変える
- data_showvariable: 変数 () を表示する
- data_hidevariable: 変数 () を隠す
- data_addtolist: () を () に追加
- data_deleteoflist: () 番目を削除
- data_deletealloflist: すべてを削除
- data_insertatlist: () を () 番目に挿入
- data_replaceitemoflist: () 番目を () で置き換え
- data_itemoflist: () の () 番目 (reporter)
- data_itemnumoflist: () の番号 (reporter)
- data_lengthoflist: () の長さ (reporter)
- data_listcontainsitem: () に () が含まれる (boolean)
- data_showlist: リスト表示
- data_hidelist: リスト非表示

### ブロック定義 (procedures)
- procedures_definition: 定義 (hat)
- procedures_prototype: プロトタイプ
- procedures_call: カスタムブロック呼び出し
- argument_reporter_string_number: 引数（文字列/数値）
- argument_reporter_boolean: 引数（真偽値）

### ペン拡張 (pen) - extensions: ["pen"]
- pen_clear: 全部消す
- pen_stamp: スタンプ
- pen_penDown: ペンを下ろす
- pen_penUp: ペンを上げる
- pen_setPenColorToColor: ペンの色を () に
- pen_changePenColorParamBy: ペンの () を () ずつ変える
- pen_setPenColorParamTo: ペンの () を () に
- pen_changePenSizeBy: ペンの太さを () ずつ変える
- pen_setPenSizeTo: ペンの太さを () に

### 音楽拡張 (music) - extensions: ["music"]
- music_playDrumForBeats: ドラムを () 拍鳴らす
- music_restForBeats: () 拍休む
- music_playNoteForBeats: () の音符を () 拍鳴らす
- music_setInstrument: 楽器を () に
- music_setTempo: テンポを () BPMに
- music_changeTempo: テンポを () ずつ変える
- music_getTempo: テンポ (reporter)

## デフォルトアセット

空の白い背景SVG:
\`\`\`svg
<svg version="1.1" width="480" height="360" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="480" height="360" fill="#ffffff"/></svg>
\`\`\`
rotationCenterX: 240, rotationCenterY: 180

シンプルな円スプライトSVG:
\`\`\`svg
<svg version="1.1" width="96" height="100" viewBox="0 0 96 100" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="50" r="40" fill="#855CD6" stroke="#5E3F99" stroke-width="4"/></svg>
\`\`\`
rotationCenterX: 48, rotationCenterY: 50

## 重要なルール

1. 必ず有効なJSONを出力してください
2. すべてのブロックには一意のIDが必要です (例: "block_1", "block_2")
3. hatブロック（イベント）は topLevel: true, parent: null
4. nextとparentの関係を正しく設定
5. 変数/リスト/ブロードキャストは対応するIDをvariables/lists/broadcastsに定義
6. 拡張機能を使用する場合はextensions配列に追加

## 出力形式

JSONのみを出力してください。説明文は不要です。
\`\`\`json
{
  "targets": [...],
  "monitors": [],
  "extensions": [],
  "meta": { "semver": "3.0.0", "vm": "0.2.0", "agent": "Scratch AI Generator" }
}
\`\`\`
`

// API endpoints
app.post('/api/generate', async (c) => {
  try {
    const { prompt, apiKey, provider, model, referenceProject } = await c.req.json()
    
    if (!prompt || !apiKey || !provider) {
      return c.json({ error: 'prompt, apiKey, provider are required' }, 400)
    }

    let userPrompt = prompt
    if (referenceProject) {
      userPrompt += `\n\n参考プロジェクト:\n\`\`\`json\n${JSON.stringify(referenceProject, null, 2)}\n\`\`\``
    }

    let result: string

    switch (provider) {
      case 'gemini':
        result = await callGemini(apiKey, model || 'gemini-1.5-flash', userPrompt)
        break
      case 'openai':
        result = await callOpenAI(apiKey, model || 'gpt-4o-mini', userPrompt)
        break
      case 'anthropic':
        result = await callAnthropic(apiKey, model || 'claude-3-5-sonnet-20241022', userPrompt)
        break
      default:
        return c.json({ error: 'Unknown provider' }, 400)
    }

    // Extract JSON from response
    const jsonMatch = result.match(/```json\s*([\s\S]*?)\s*```/) || result.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return c.json({ error: 'Failed to extract JSON from AI response', rawResponse: result }, 500)
    }

    const projectJson = JSON.parse(jsonMatch[1] || jsonMatch[0])
    
    return c.json({ success: true, project: projectJson })
  } catch (error: any) {
    return c.json({ error: error.message || 'Generation failed' }, 500)
  }
})

app.post('/api/edit', async (c) => {
  try {
    const { prompt, apiKey, provider, model, currentProject } = await c.req.json()
    
    if (!prompt || !apiKey || !provider || !currentProject) {
      return c.json({ error: 'prompt, apiKey, provider, currentProject are required' }, 400)
    }

    const editPrompt = `以下の既存のScratchプロジェクトを編集してください。

編集指示: ${prompt}

現在のプロジェクト:
\`\`\`json
${JSON.stringify(currentProject, null, 2)}
\`\`\`

編集後の完全なproject.jsonを出力してください。`

    let result: string

    switch (provider) {
      case 'gemini':
        result = await callGemini(apiKey, model || 'gemini-1.5-flash', editPrompt)
        break
      case 'openai':
        result = await callOpenAI(apiKey, model || 'gpt-4o-mini', editPrompt)
        break
      case 'anthropic':
        result = await callAnthropic(apiKey, model || 'claude-3-5-sonnet-20241022', editPrompt)
        break
      default:
        return c.json({ error: 'Unknown provider' }, 400)
    }

    const jsonMatch = result.match(/```json\s*([\s\S]*?)\s*```/) || result.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return c.json({ error: 'Failed to extract JSON from AI response', rawResponse: result }, 500)
    }

    const projectJson = JSON.parse(jsonMatch[1] || jsonMatch[0])
    
    return c.json({ success: true, project: projectJson })
  } catch (error: any) {
    return c.json({ error: error.message || 'Edit failed' }, 500)
  }
})

// Gemini API call
async function callGemini(apiKey: string, model: string, prompt: string): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: SCRATCH_SYSTEM_PROMPT + '\n\nユーザーリクエスト:\n' + prompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 8192
        }
      })
    }
  )
  
  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Gemini API error: ${error}`)
  }
  
  const data: any = await response.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text || ''
}

// OpenAI API call
async function callOpenAI(apiKey: string, model: string, prompt: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'system', content: SCRATCH_SYSTEM_PROMPT },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 8192
    })
  })
  
  if (!response.ok) {
    const error = await response.text()
    throw new Error(`OpenAI API error: ${error}`)
  }
  
  const data: any = await response.json()
  return data.choices?.[0]?.message?.content || ''
}

// Anthropic API call
async function callAnthropic(apiKey: string, model: string, prompt: string): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: model,
      max_tokens: 8192,
      system: SCRATCH_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: prompt }]
    })
  })
  
  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Anthropic API error: ${error}`)
  }
  
  const data: any = await response.json()
  return data.content?.[0]?.text || ''
}

// Health check
app.get('/api/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Main HTML page
app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Scratch AI Generator</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js"></script>
  <script src="/static/scratch-blocks-data.js"></script>
  <style>
    .tab-content { display: none; }
    .tab-content.active { display: block; }
    .json-editor { font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace; font-size: 12px; }
    .category-motion { background: #4C97FF; }
    .category-looks { background: #9966FF; }
    .category-sound { background: #CF63CF; }
    .category-events { background: #FFBF00; }
    .category-control { background: #FFAB19; }
    .category-sensing { background: #5CB1D6; }
    .category-operators { background: #59C059; }
    .category-variables { background: #FF8C1A; }
    .category-myBlocks { background: #FF6680; }
    .category-pen { background: #0FBD8C; }
    .category-music { background: #CF63CF; }
    .block-item { cursor: pointer; transition: transform 0.1s; }
    .block-item:hover { transform: scale(1.02); }
    .loader { border: 3px solid #f3f3f3; border-top: 3px solid #4C97FF; border-radius: 50%; width: 20px; height: 20px; animation: spin 1s linear infinite; display: inline-block; }
    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
  </style>
</head>
<body class="bg-gray-900 text-white min-h-screen">
  <div class="container mx-auto px-4 py-6 max-w-7xl">
    <!-- Header -->
    <header class="mb-6">
      <h1 class="text-3xl font-bold flex items-center gap-3">
        <i class="fas fa-robot text-yellow-400"></i>
        Scratch AI Generator
      </h1>
      <p class="text-gray-400 mt-1">AIを使ってScratchプロジェクトを自動生成</p>
    </header>

    <!-- API Settings -->
    <div class="bg-gray-800 rounded-lg p-4 mb-6">
      <h2 class="text-lg font-semibold mb-3"><i class="fas fa-key mr-2"></i>API設定</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label class="block text-sm text-gray-400 mb-1">AIプロバイダー</label>
          <select id="provider" class="w-full bg-gray-700 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500">
            <option value="gemini">Google Gemini</option>
            <option value="openai">OpenAI (ChatGPT)</option>
            <option value="anthropic">Anthropic (Claude)</option>
          </select>
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">モデル</label>
          <select id="model" class="w-full bg-gray-700 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500">
            <!-- Populated dynamically -->
          </select>
        </div>
        <div>
          <label class="block text-sm text-gray-400 mb-1">APIキー</label>
          <input type="password" id="apiKey" class="w-full bg-gray-700 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500" placeholder="APIキーを入力">
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left Panel: Input -->
      <div class="lg:col-span-1 space-y-4">
        <!-- Tabs -->
        <div class="flex border-b border-gray-700">
          <button class="tab-btn px-4 py-2 border-b-2 border-blue-500 text-blue-400" data-tab="generate">
            <i class="fas fa-magic mr-1"></i>生成
          </button>
          <button class="tab-btn px-4 py-2 border-b-2 border-transparent text-gray-400" data-tab="reference">
            <i class="fas fa-file-import mr-1"></i>参考
          </button>
          <button class="tab-btn px-4 py-2 border-b-2 border-transparent text-gray-400" data-tab="blocks">
            <i class="fas fa-cubes mr-1"></i>ブロック
          </button>
        </div>

        <!-- Generate Tab -->
        <div id="tab-generate" class="tab-content active">
          <div class="bg-gray-800 rounded-lg p-4">
            <label class="block text-sm text-gray-400 mb-2">プロンプト</label>
            <textarea id="prompt" rows="8" class="w-full bg-gray-700 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 resize-none" placeholder="作りたいScratchプロジェクトを説明してください...&#10;&#10;例: ネコが矢印キーで動いて、壁に当たると跳ね返るゲーム"></textarea>
            <div class="flex gap-2 mt-3">
              <button id="generateBtn" class="flex-1 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-semibold transition">
                <i class="fas fa-wand-magic-sparkles mr-1"></i>生成
              </button>
              <button id="editBtn" class="flex-1 bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-semibold transition">
                <i class="fas fa-edit mr-1"></i>AIで編集
              </button>
            </div>
          </div>
        </div>

        <!-- Reference Tab -->
        <div id="tab-reference" class="tab-content">
          <div class="bg-gray-800 rounded-lg p-4">
            <label class="block text-sm text-gray-400 mb-2">参考ファイル (.sb3)</label>
            <div class="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
              <input type="file" id="referenceFile" accept=".sb3" class="hidden">
              <i class="fas fa-cloud-upload-alt text-4xl text-gray-500 mb-2"></i>
              <p class="text-gray-400 mb-2">クリックまたはドラッグ&ドロップ</p>
              <button onclick="document.getElementById('referenceFile').click()" class="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition">
                ファイルを選択
              </button>
            </div>
            <div id="referenceInfo" class="mt-3 hidden">
              <div class="bg-gray-700 rounded p-3">
                <p class="text-sm"><i class="fas fa-file mr-2 text-blue-400"></i><span id="refFileName"></span></p>
                <button onclick="clearReference()" class="text-red-400 text-sm mt-1 hover:underline">
                  <i class="fas fa-times"></i> 削除
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Blocks Tab -->
        <div id="tab-blocks" class="tab-content">
          <div class="bg-gray-800 rounded-lg p-4 max-h-96 overflow-y-auto">
            <div id="blocksList"></div>
          </div>
        </div>
      </div>

      <!-- Middle Panel: Editor -->
      <div class="lg:col-span-1">
        <div class="bg-gray-800 rounded-lg p-4 h-full">
          <div class="flex justify-between items-center mb-3">
            <h3 class="font-semibold"><i class="fas fa-code mr-2"></i>JSON エディター</h3>
            <div class="flex gap-2">
              <button id="formatBtn" class="text-sm bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded">
                <i class="fas fa-align-left mr-1"></i>整形
              </button>
              <button id="validateBtn" class="text-sm bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded">
                <i class="fas fa-check mr-1"></i>検証
              </button>
            </div>
          </div>
          <textarea id="jsonEditor" class="json-editor w-full h-96 bg-gray-900 rounded p-3 resize-none focus:ring-2 focus:ring-blue-500" spellcheck="false"></textarea>
          <div id="editorStatus" class="mt-2 text-sm"></div>
        </div>
      </div>

      <!-- Right Panel: Actions & Preview -->
      <div class="lg:col-span-1 space-y-4">
        <!-- Actions -->
        <div class="bg-gray-800 rounded-lg p-4">
          <h3 class="font-semibold mb-3"><i class="fas fa-download mr-2"></i>エクスポート</h3>
          <div class="space-y-2">
            <button id="downloadBtn" class="w-full bg-purple-600 hover:bg-purple-700 px-4 py-3 rounded font-semibold transition">
              <i class="fas fa-file-archive mr-2"></i>SB3ファイルをダウンロード
            </button>
            <button id="downloadJsonBtn" class="w-full bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded transition">
              <i class="fas fa-file-code mr-2"></i>JSONをダウンロード
            </button>
          </div>
        </div>

        <!-- Project Info -->
        <div class="bg-gray-800 rounded-lg p-4">
          <h3 class="font-semibold mb-3"><i class="fas fa-info-circle mr-2"></i>プロジェクト情報</h3>
          <div id="projectInfo" class="text-sm text-gray-400">
            <p>プロジェクトを生成または読み込んでください</p>
          </div>
        </div>

        <!-- Quick Templates -->
        <div class="bg-gray-800 rounded-lg p-4">
          <h3 class="font-semibold mb-3"><i class="fas fa-bolt mr-2"></i>クイックテンプレート</h3>
          <div class="space-y-2">
            <button class="template-btn w-full text-left bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded transition text-sm" data-template="catMove">
              🐱 ネコが動く
            </button>
            <button class="template-btn w-full text-left bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded transition text-sm" data-template="bouncingBall">
              ⚽ 跳ねるボール
            </button>
            <button class="template-btn w-full text-left bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded transition text-sm" data-template="drawing">
              🖌️ お絵かき
            </button>
            <button class="template-btn w-full text-left bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded transition text-sm" data-template="clickGame">
              🎯 クリックゲーム
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Loading Overlay -->
  <div id="loadingOverlay" class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center hidden z-50">
    <div class="bg-gray-800 rounded-lg p-6 text-center">
      <div class="loader mx-auto mb-3"></div>
      <p id="loadingText">AIが生成中...</p>
    </div>
  </div>

  <script src="/static/app.js"></script>
</body>
</html>`)
})

export default app
