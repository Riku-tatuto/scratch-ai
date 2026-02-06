// Scratch 3.0 Complete Block Opcodes and Structure Reference
// This file contains ALL block information for AI prompt generation

window.SCRATCH_BLOCKS_DATA = {
  // ==================== SB3 FILE STRUCTURE ====================
  sb3Structure: {
    description: "sb3ファイルはZIPアーカイブで、project.jsonと各種アセットファイル(画像/音声)を含む",
    requiredFiles: ["project.json"],
    optionalFiles: ["*.svg", "*.png", "*.wav", "*.mp3"],
    assetNaming: "MD5ハッシュ + 拡張子 (例: a7f8234...abc.svg)"
  },

  // ==================== PROJECT.JSON STRUCTURE ====================
  projectStructure: {
    targets: "スプライトとステージの配列",
    monitors: "変数モニター(表示)の配列",
    extensions: "使用する拡張機能の識別子配列 (pen, music, etc.)",
    meta: {
      semver: "3.0.0",
      vm: "Scratch VMバージョン",
      agent: "作成者のユーザーエージェント"
    }
  },

  // ==================== TARGET STRUCTURE ====================
  targetStructure: {
    common: {
      isStage: "true: ステージ, false: スプライト",
      name: "スプライト名 (ステージは常に'Stage')",
      variables: "変数オブジェクト {id: [name, value, isCloud?]}",
      lists: "リストオブジェクト {id: [name, [values]]}",
      broadcasts: "ブロードキャストオブジェクト {id: name}",
      blocks: "ブロックオブジェクト {id: blockObject}",
      comments: "コメントオブジェクト",
      currentCostume: "現在のコスチューム番号",
      costumes: "コスチューム配列",
      sounds: "サウンド配列",
      layerOrder: "レイヤー順序",
      volume: "音量 (0-100)"
    },
    stageOnly: {
      tempo: "テンポ (BPM)",
      videoState: "'on', 'off', 'on-flipped'",
      videoTransparency: "ビデオ透明度 (デフォルト50)",
      textToSpeechLanguage: "TTS言語設定"
    },
    spriteOnly: {
      visible: "表示/非表示",
      x: "X座標",
      y: "Y座標",
      size: "サイズ（％）",
      direction: "向き（度）",
      draggable: "ドラッグ可能",
      rotationStyle: "'all around', 'left-right', 'don't rotate'"
    }
  },

  // ==================== BLOCK STRUCTURE ====================
  blockStructure: {
    opcode: "ブロック識別子 (例: motion_movesteps)",
    next: "次のブロックID (null可)",
    parent: "親ブロックID (null可)",
    inputs: "入力オブジェクト {inputName: [shadowType, value/id, obscuredId?]}",
    fields: "フィールドオブジェクト {fieldName: [value, id?]}",
    shadow: "true: シャドウブロック",
    topLevel: "true: 最上位ブロック",
    x: "コードエリア内のX座標 (topLevelのみ)",
    y: "コードエリア内のY座標 (topLevelのみ)",
    mutation: "mutations (procedures用)"
  },

  // ==================== INPUT SHADOW TYPES ====================
  inputShadowTypes: {
    1: "シャドウのみ",
    2: "シャドウなし（入力あり）",
    3: "シャドウあり（入力で覆われている）"
  },

  // ==================== PRIMITIVE TYPES (配列形式) ====================
  primitiveTypes: {
    4: "Number",
    5: "Positive Number",
    6: "Positive Integer",
    7: "Integer",
    8: "Angle",
    9: "Color (#RRGGBB)",
    10: "String",
    11: "Broadcast (name, id)",
    12: "Variable (name, id, x?, y?)",
    13: "List (name, id, x?, y?)"
  },

  // ==================== EXTENSIONS ====================
  extensions: [
    { id: "pen", name: "ペン", description: "描画機能" },
    { id: "music", name: "音楽", description: "楽器とドラム" },
    { id: "videoSensing", name: "ビデオセンシング", description: "カメラ入力" },
    { id: "text2speech", name: "テキスト読み上げ", description: "TTS機能" },
    { id: "translate", name: "翻訳", description: "言語翻訳" },
    { id: "makeymakey", name: "Makey Makey", description: "入力デバイス" },
    { id: "microbit", name: "micro:bit", description: "マイクロビット" },
    { id: "ev3", name: "LEGO MINDSTORMS EV3", description: "レゴEV3" },
    { id: "boost", name: "LEGO BOOST", description: "レゴBOOST" },
    { id: "wedo2", name: "LEGO WeDo 2.0", description: "レゴWeDo" },
    { id: "gdxfor", name: "Go Direct Force", description: "力センサー" }
  ],

  // ==================== ALL BLOCKS BY CATEGORY ====================
  blocks: {
    // ========== MOTION ==========
    motion: {
      category: "動き",
      color: "#4C97FF",
      blocks: [
        { opcode: "motion_movesteps", type: "stack", text: "() 歩動かす", inputs: { STEPS: "number" } },
        { opcode: "motion_turnright", type: "stack", text: "右に () 度回す", inputs: { DEGREES: "number" } },
        { opcode: "motion_turnleft", type: "stack", text: "左に () 度回す", inputs: { DEGREES: "number" } },
        { opcode: "motion_goto", type: "stack", text: "() へ行く", inputs: { TO: "menu" }, menus: { TO: ["_random_", "_mouse_", "スプライト名"] } },
        { opcode: "motion_gotoxy", type: "stack", text: "x座標を () y座標を () にする", inputs: { X: "number", Y: "number" } },
        { opcode: "motion_glideto", type: "stack", text: "() 秒で () へ行く", inputs: { SECS: "number", TO: "menu" } },
        { opcode: "motion_glidesecstoxy", type: "stack", text: "() 秒でx座標を () y座標を () に変える", inputs: { SECS: "number", X: "number", Y: "number" } },
        { opcode: "motion_pointindirection", type: "stack", text: "() 度に向ける", inputs: { DIRECTION: "angle" } },
        { opcode: "motion_pointtowards", type: "stack", text: "() へ向ける", inputs: { TOWARDS: "menu" } },
        { opcode: "motion_changexby", type: "stack", text: "x座標を () ずつ変える", inputs: { DX: "number" } },
        { opcode: "motion_setx", type: "stack", text: "x座標を () にする", inputs: { X: "number" } },
        { opcode: "motion_changeyby", type: "stack", text: "y座標を () ずつ変える", inputs: { DY: "number" } },
        { opcode: "motion_sety", type: "stack", text: "y座標を () にする", inputs: { Y: "number" } },
        { opcode: "motion_ifonedgebounce", type: "stack", text: "もし端に着いたら、跳ね返る" },
        { opcode: "motion_setrotationstyle", type: "stack", text: "回転方法を () にする", fields: { STYLE: ["left-right", "don't rotate", "all around"] } },
        { opcode: "motion_xposition", type: "reporter", text: "x座標" },
        { opcode: "motion_yposition", type: "reporter", text: "y座標" },
        { opcode: "motion_direction", type: "reporter", text: "向き" }
      ]
    },

    // ========== LOOKS ==========
    looks: {
      category: "見た目",
      color: "#9966FF",
      blocks: [
        { opcode: "looks_sayforsecs", type: "stack", text: "() と () 秒言う", inputs: { MESSAGE: "string", SECS: "number" } },
        { opcode: "looks_say", type: "stack", text: "() と言う", inputs: { MESSAGE: "string" } },
        { opcode: "looks_thinkforsecs", type: "stack", text: "() と () 秒考える", inputs: { MESSAGE: "string", SECS: "number" } },
        { opcode: "looks_think", type: "stack", text: "() と考える", inputs: { MESSAGE: "string" } },
        { opcode: "looks_switchcostumeto", type: "stack", text: "コスチュームを () にする", inputs: { COSTUME: "menu" } },
        { opcode: "looks_nextcostume", type: "stack", text: "次のコスチュームにする" },
        { opcode: "looks_switchbackdropto", type: "stack", text: "背景を () にする", inputs: { BACKDROP: "menu" } },
        { opcode: "looks_switchbackdroptoandwait", type: "stack", text: "背景を () にして待つ", inputs: { BACKDROP: "menu" } },
        { opcode: "looks_nextbackdrop", type: "stack", text: "次の背景にする" },
        { opcode: "looks_changesizeby", type: "stack", text: "大きさを () ずつ変える", inputs: { CHANGE: "number" } },
        { opcode: "looks_setsizeto", type: "stack", text: "大きさを () %にする", inputs: { SIZE: "number" } },
        { opcode: "looks_changeeffectby", type: "stack", text: "() の効果を () ずつ変える", fields: { EFFECT: ["COLOR", "FISHEYE", "WHIRL", "PIXELATE", "MOSAIC", "BRIGHTNESS", "GHOST"] }, inputs: { CHANGE: "number" } },
        { opcode: "looks_seteffectto", type: "stack", text: "() の効果を () にする", fields: { EFFECT: ["COLOR", "FISHEYE", "WHIRL", "PIXELATE", "MOSAIC", "BRIGHTNESS", "GHOST"] }, inputs: { VALUE: "number" } },
        { opcode: "looks_cleargraphiceffects", type: "stack", text: "画像効果をなくす" },
        { opcode: "looks_show", type: "stack", text: "表示する" },
        { opcode: "looks_hide", type: "stack", text: "隠す" },
        { opcode: "looks_gotofrontback", type: "stack", text: "() 層に移動する", fields: { FRONT_BACK: ["front", "back"] } },
        { opcode: "looks_goforwardbackwardlayers", type: "stack", text: "() 層 () 移動する", fields: { FORWARD_BACKWARD: ["forward", "backward"] }, inputs: { NUM: "number" } },
        { opcode: "looks_costumenumbername", type: "reporter", text: "コスチュームの ()", fields: { NUMBER_NAME: ["number", "name"] } },
        { opcode: "looks_backdropnumbername", type: "reporter", text: "背景の ()", fields: { NUMBER_NAME: ["number", "name"] } },
        { opcode: "looks_size", type: "reporter", text: "大きさ" }
      ]
    },

    // ========== SOUND ==========
    sound: {
      category: "音",
      color: "#CF63CF",
      blocks: [
        { opcode: "sound_playuntildone", type: "stack", text: "() の音を鳴らす（終わるまで）", inputs: { SOUND_MENU: "menu" } },
        { opcode: "sound_play", type: "stack", text: "() の音を鳴らす", inputs: { SOUND_MENU: "menu" } },
        { opcode: "sound_stopallsounds", type: "stack", text: "すべての音を止める" },
        { opcode: "sound_changeeffectby", type: "stack", text: "() の効果を () ずつ変える", fields: { EFFECT: ["PITCH", "PAN"] }, inputs: { VALUE: "number" } },
        { opcode: "sound_seteffectto", type: "stack", text: "() の効果を () にする", fields: { EFFECT: ["PITCH", "PAN"] }, inputs: { VALUE: "number" } },
        { opcode: "sound_cleareffects", type: "stack", text: "音の効果をなくす" },
        { opcode: "sound_changevolumeby", type: "stack", text: "音量を () ずつ変える", inputs: { VOLUME: "number" } },
        { opcode: "sound_setvolumeto", type: "stack", text: "音量を () %にする", inputs: { VOLUME: "number" } },
        { opcode: "sound_volume", type: "reporter", text: "音量" }
      ]
    },

    // ========== EVENTS ==========
    events: {
      category: "イベント",
      color: "#FFBF00",
      blocks: [
        { opcode: "event_whenflagclicked", type: "hat", text: "緑の旗がクリックされたとき" },
        { opcode: "event_whenkeypressed", type: "hat", text: "() キーが押されたとき", fields: { KEY_OPTION: ["space", "up arrow", "down arrow", "left arrow", "right arrow", "any", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"] } },
        { opcode: "event_whenthisspriteclicked", type: "hat", text: "このスプライトがクリックされたとき" },
        { opcode: "event_whenstageclicked", type: "hat", text: "ステージがクリックされたとき" },
        { opcode: "event_whenbackdropswitchesto", type: "hat", text: "背景が () になったとき", fields: { BACKDROP: "backdrop_name" } },
        { opcode: "event_whengreaterthan", type: "hat", text: "() > () のとき", fields: { WHENGREATERTHANMENU: ["LOUDNESS", "TIMER"] }, inputs: { VALUE: "number" } },
        { opcode: "event_whenbroadcastreceived", type: "hat", text: "() を受け取ったとき", fields: { BROADCAST_OPTION: "broadcast_name" } },
        { opcode: "event_broadcast", type: "stack", text: "() を送る", inputs: { BROADCAST_INPUT: "broadcast" } },
        { opcode: "event_broadcastandwait", type: "stack", text: "() を送って待つ", inputs: { BROADCAST_INPUT: "broadcast" } }
      ]
    },

    // ========== CONTROL ==========
    control: {
      category: "制御",
      color: "#FFAB19",
      blocks: [
        { opcode: "control_wait", type: "stack", text: "() 秒待つ", inputs: { DURATION: "number" } },
        { opcode: "control_repeat", type: "loop", text: "() 回繰り返す", inputs: { TIMES: "number", SUBSTACK: "stack" } },
        { opcode: "control_forever", type: "loop", text: "ずっと", inputs: { SUBSTACK: "stack" }, isTerminal: true },
        { opcode: "control_if", type: "conditional", text: "もし () なら", inputs: { CONDITION: "boolean", SUBSTACK: "stack" } },
        { opcode: "control_if_else", type: "conditional", text: "もし () なら...でなければ", inputs: { CONDITION: "boolean", SUBSTACK: "stack", SUBSTACK2: "stack" } },
        { opcode: "control_wait_until", type: "stack", text: "() まで待つ", inputs: { CONDITION: "boolean" } },
        { opcode: "control_repeat_until", type: "loop", text: "() まで繰り返す", inputs: { CONDITION: "boolean", SUBSTACK: "stack" } },
        { opcode: "control_stop", type: "stack", text: "() を止める", fields: { STOP_OPTION: ["all", "this script", "other scripts in sprite"] }, mutation: { hasnext: "depends" } },
        { opcode: "control_start_as_clone", type: "hat", text: "クローンされたとき" },
        { opcode: "control_create_clone_of", type: "stack", text: "() のクローンを作る", inputs: { CLONE_OPTION: "menu" } },
        { opcode: "control_delete_this_clone", type: "stack", text: "このクローンを削除する", isTerminal: true }
      ]
    },

    // ========== SENSING ==========
    sensing: {
      category: "調べる",
      color: "#5CB1D6",
      blocks: [
        { opcode: "sensing_touchingobject", type: "boolean", text: "() に触れた", inputs: { TOUCHINGOBJECTMENU: "menu" } },
        { opcode: "sensing_touchingcolor", type: "boolean", text: "() 色に触れた", inputs: { COLOR: "color" } },
        { opcode: "sensing_coloristouchingcolor", type: "boolean", text: "() 色が () 色に触れた", inputs: { COLOR: "color", COLOR2: "color" } },
        { opcode: "sensing_distanceto", type: "reporter", text: "() までの距離", inputs: { DISTANCETOMENU: "menu" } },
        { opcode: "sensing_askandwait", type: "stack", text: "() と聞いて待つ", inputs: { QUESTION: "string" } },
        { opcode: "sensing_answer", type: "reporter", text: "答え" },
        { opcode: "sensing_keypressed", type: "boolean", text: "() キーが押された", inputs: { KEY_OPTION: "menu" } },
        { opcode: "sensing_mousedown", type: "boolean", text: "マウスが押された" },
        { opcode: "sensing_mousex", type: "reporter", text: "マウスのx座標" },
        { opcode: "sensing_mousey", type: "reporter", text: "マウスのy座標" },
        { opcode: "sensing_setdragmode", type: "stack", text: "ドラッグモードを () にする", fields: { DRAG_MODE: ["draggable", "not draggable"] } },
        { opcode: "sensing_loudness", type: "reporter", text: "音量" },
        { opcode: "sensing_timer", type: "reporter", text: "タイマー" },
        { opcode: "sensing_resettimer", type: "stack", text: "タイマーをリセット" },
        { opcode: "sensing_of", type: "reporter", text: "() の ()", fields: { PROPERTY: ["x position", "y position", "direction", "costume #", "costume name", "backdrop #", "backdrop name", "size", "volume"] }, inputs: { OBJECT: "menu" } },
        { opcode: "sensing_current", type: "reporter", text: "現在の ()", fields: { CURRENTMENU: ["YEAR", "MONTH", "DATE", "DAYOFWEEK", "HOUR", "MINUTE", "SECOND"] } },
        { opcode: "sensing_dayssince2000", type: "reporter", text: "2000年からの日数" },
        { opcode: "sensing_username", type: "reporter", text: "ユーザー名" }
      ]
    },

    // ========== OPERATORS ==========
    operators: {
      category: "演算",
      color: "#59C059",
      blocks: [
        { opcode: "operator_add", type: "reporter", text: "() + ()", inputs: { NUM1: "number", NUM2: "number" } },
        { opcode: "operator_subtract", type: "reporter", text: "() - ()", inputs: { NUM1: "number", NUM2: "number" } },
        { opcode: "operator_multiply", type: "reporter", text: "() * ()", inputs: { NUM1: "number", NUM2: "number" } },
        { opcode: "operator_divide", type: "reporter", text: "() / ()", inputs: { NUM1: "number", NUM2: "number" } },
        { opcode: "operator_random", type: "reporter", text: "() から () までの乱数", inputs: { FROM: "number", TO: "number" } },
        { opcode: "operator_gt", type: "boolean", text: "() > ()", inputs: { OPERAND1: "number", OPERAND2: "number" } },
        { opcode: "operator_lt", type: "boolean", text: "() < ()", inputs: { OPERAND1: "number", OPERAND2: "number" } },
        { opcode: "operator_equals", type: "boolean", text: "() = ()", inputs: { OPERAND1: "string", OPERAND2: "string" } },
        { opcode: "operator_and", type: "boolean", text: "() かつ ()", inputs: { OPERAND1: "boolean", OPERAND2: "boolean" } },
        { opcode: "operator_or", type: "boolean", text: "() または ()", inputs: { OPERAND1: "boolean", OPERAND2: "boolean" } },
        { opcode: "operator_not", type: "boolean", text: "() ではない", inputs: { OPERAND: "boolean" } },
        { opcode: "operator_join", type: "reporter", text: "() と () を結合", inputs: { STRING1: "string", STRING2: "string" } },
        { opcode: "operator_letter_of", type: "reporter", text: "() 番目の文字 ()", inputs: { LETTER: "number", STRING: "string" } },
        { opcode: "operator_length", type: "reporter", text: "() の長さ", inputs: { STRING: "string" } },
        { opcode: "operator_contains", type: "boolean", text: "() に () が含まれる", inputs: { STRING1: "string", STRING2: "string" } },
        { opcode: "operator_mod", type: "reporter", text: "() を () で割った余り", inputs: { NUM1: "number", NUM2: "number" } },
        { opcode: "operator_round", type: "reporter", text: "() を四捨五入", inputs: { NUM: "number" } },
        { opcode: "operator_mathop", type: "reporter", text: "() の ()", fields: { OPERATOR: ["abs", "floor", "ceiling", "sqrt", "sin", "cos", "tan", "asin", "acos", "atan", "ln", "log", "e ^", "10 ^"] }, inputs: { NUM: "number" } }
      ]
    },

    // ========== VARIABLES ==========
    variables: {
      category: "変数",
      color: "#FF8C1A",
      blocks: [
        { opcode: "data_variable", type: "reporter", text: "(変数)", note: "プリミティブ12で表現可能" },
        { opcode: "data_setvariableto", type: "stack", text: "() を () にする", fields: { VARIABLE: "variable" }, inputs: { VALUE: "string" } },
        { opcode: "data_changevariableby", type: "stack", text: "() を () ずつ変える", fields: { VARIABLE: "variable" }, inputs: { VALUE: "number" } },
        { opcode: "data_showvariable", type: "stack", text: "変数 () を表示する", fields: { VARIABLE: "variable" } },
        { opcode: "data_hidevariable", type: "stack", text: "変数 () を隠す", fields: { VARIABLE: "variable" } }
      ]
    },

    // ========== LISTS ==========
    lists: {
      category: "リスト",
      color: "#FF661A",
      blocks: [
        { opcode: "data_listcontents", type: "reporter", text: "(リスト)", note: "プリミティブ13で表現可能" },
        { opcode: "data_addtolist", type: "stack", text: "() を () に追加する", inputs: { ITEM: "string" }, fields: { LIST: "list" } },
        { opcode: "data_deleteoflist", type: "stack", text: "() 番目を () から削除する", inputs: { INDEX: "number" }, fields: { LIST: "list" } },
        { opcode: "data_deletealloflist", type: "stack", text: "() のすべてを削除する", fields: { LIST: "list" } },
        { opcode: "data_insertatlist", type: "stack", text: "() を () の () 番目に挿入する", inputs: { ITEM: "string", INDEX: "number" }, fields: { LIST: "list" } },
        { opcode: "data_replaceitemoflist", type: "stack", text: "() の () 番目を () で置き換える", inputs: { INDEX: "number", ITEM: "string" }, fields: { LIST: "list" } },
        { opcode: "data_itemoflist", type: "reporter", text: "() の () 番目", inputs: { INDEX: "number" }, fields: { LIST: "list" } },
        { opcode: "data_itemnumoflist", type: "reporter", text: "() の () の番号", inputs: { ITEM: "string" }, fields: { LIST: "list" } },
        { opcode: "data_lengthoflist", type: "reporter", text: "() の長さ", fields: { LIST: "list" } },
        { opcode: "data_listcontainsitem", type: "boolean", text: "() に () が含まれる", inputs: { ITEM: "string" }, fields: { LIST: "list" } },
        { opcode: "data_showlist", type: "stack", text: "リスト () を表示する", fields: { LIST: "list" } },
        { opcode: "data_hidelist", type: "stack", text: "リスト () を隠す", fields: { LIST: "list" } }
      ]
    },

    // ========== MY BLOCKS (PROCEDURES) ==========
    myBlocks: {
      category: "ブロック定義",
      color: "#FF6680",
      blocks: [
        { opcode: "procedures_definition", type: "hat", text: "定義 [カスタムブロック名]", note: "procedures_prototypeを子に持つ" },
        { opcode: "procedures_prototype", type: "special", text: "[カスタムブロック定義]", mutation: { proccode: "ブロック名 %s %b", argumentids: "引数ID配列", argumentnames: "引数名配列", argumentdefaults: "デフォルト値", warp: "高速実行" } },
        { opcode: "procedures_call", type: "stack", text: "[カスタムブロック呼び出し]", mutation: { proccode: "ブロック名", argumentids: "引数ID配列", warp: "高速実行" } },
        { opcode: "argument_reporter_string_number", type: "reporter", text: "(引数:文字列/数値)", fields: { VALUE: "引数名" } },
        { opcode: "argument_reporter_boolean", type: "boolean", text: "<引数:真偽値>", fields: { VALUE: "引数名" } }
      ]
    },

    // ========== PEN EXTENSION ==========
    pen: {
      category: "ペン",
      color: "#0FBD8C",
      extensionId: "pen",
      blocks: [
        { opcode: "pen_clear", type: "stack", text: "全部消す" },
        { opcode: "pen_stamp", type: "stack", text: "スタンプ" },
        { opcode: "pen_penDown", type: "stack", text: "ペンを下ろす" },
        { opcode: "pen_penUp", type: "stack", text: "ペンを上げる" },
        { opcode: "pen_setPenColorToColor", type: "stack", text: "ペンの色を () にする", inputs: { COLOR: "color" } },
        { opcode: "pen_changePenColorParamBy", type: "stack", text: "ペンの () を () ずつ変える", fields: { COLOR_PARAM: ["color", "saturation", "brightness", "transparency"] }, inputs: { VALUE: "number" } },
        { opcode: "pen_setPenColorParamTo", type: "stack", text: "ペンの () を () にする", fields: { COLOR_PARAM: ["color", "saturation", "brightness", "transparency"] }, inputs: { VALUE: "number" } },
        { opcode: "pen_changePenSizeBy", type: "stack", text: "ペンの太さを () ずつ変える", inputs: { SIZE: "number" } },
        { opcode: "pen_setPenSizeTo", type: "stack", text: "ペンの太さを () にする", inputs: { SIZE: "number" } }
      ]
    },

    // ========== MUSIC EXTENSION ==========
    music: {
      category: "音楽",
      color: "#CF63CF",
      extensionId: "music",
      blocks: [
        { opcode: "music_playDrumForBeats", type: "stack", text: "() のドラムを () 拍鳴らす", inputs: { DRUM: "menu", BEATS: "number" } },
        { opcode: "music_restForBeats", type: "stack", text: "() 拍休む", inputs: { BEATS: "number" } },
        { opcode: "music_playNoteForBeats", type: "stack", text: "() の音符を () 拍鳴らす", inputs: { NOTE: "number", BEATS: "number" } },
        { opcode: "music_setInstrument", type: "stack", text: "楽器を () にする", inputs: { INSTRUMENT: "menu" } },
        { opcode: "music_setTempo", type: "stack", text: "テンポを () BPMにする", inputs: { TEMPO: "number" } },
        { opcode: "music_changeTempo", type: "stack", text: "テンポを () ずつ変える", inputs: { TEMPO: "number" } },
        { opcode: "music_getTempo", type: "reporter", text: "テンポ" }
      ]
    },

    // ========== TEXT TO SPEECH EXTENSION ==========
    text2speech: {
      category: "音声合成",
      color: "#0FBD8C",
      extensionId: "text2speech",
      blocks: [
        { opcode: "text2speech_speakAndWait", type: "stack", text: "() と話す", inputs: { WORDS: "string" } },
        { opcode: "text2speech_setVoice", type: "stack", text: "声を () にする", inputs: { VOICE: "menu" } },
        { opcode: "text2speech_setLanguage", type: "stack", text: "言語を () にする", inputs: { LANGUAGE: "menu" } }
      ]
    },

    // ========== TRANSLATE EXTENSION ==========
    translate: {
      category: "翻訳",
      color: "#0FBD8C",
      extensionId: "translate",
      blocks: [
        { opcode: "translate_getTranslate", type: "reporter", text: "() を () に翻訳", inputs: { WORDS: "string", LANGUAGE: "menu" } },
        { opcode: "translate_getViewerLanguage", type: "reporter", text: "言語" }
      ]
    },

    // ========== VIDEO SENSING EXTENSION ==========
    videoSensing: {
      category: "ビデオセンシング",
      color: "#0FBD8C",
      extensionId: "videoSensing",
      blocks: [
        { opcode: "videoSensing_whenMotionGreaterThan", type: "hat", text: "ビデオの動きが () より大きいとき", inputs: { REFERENCE: "number" } },
        { opcode: "videoSensing_videoOn", type: "reporter", text: "() の () ビデオ", fields: { ATTRIBUTE: ["motion", "direction"] }, inputs: { SUBJECT: "menu" } },
        { opcode: "videoSensing_videoToggle", type: "stack", text: "ビデオを () にする", inputs: { VIDEO_STATE: "menu" } },
        { opcode: "videoSensing_setVideoTransparency", type: "stack", text: "ビデオの透明度を () にする", inputs: { TRANSPARENCY: "number" } }
      ]
    }
  },

  // ==================== COSTUME/SOUND STRUCTURE ====================
  assetStructure: {
    costume: {
      assetId: "MD5ハッシュ",
      name: "コスチューム名",
      md5ext: "MD5ハッシュ.拡張子",
      dataFormat: "svg/png/jpg",
      bitmapResolution: "ビットマップ解像度 (省略可)",
      rotationCenterX: "回転中心X",
      rotationCenterY: "回転中心Y"
    },
    sound: {
      assetId: "MD5ハッシュ",
      name: "サウンド名",
      md5ext: "MD5ハッシュ.拡張子",
      dataFormat: "wav/mp3",
      rate: "サンプリングレート",
      sampleCount: "サンプル数"
    }
  },

  // ==================== EXAMPLE PROJECT.JSON ====================
  exampleProject: {
    description: "最小限のScratchプロジェクト例",
    json: {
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
          costumes: [
            {
              assetId: "cd21514d0531fdffb22204e0ec5ed84a",
              name: "背景1",
              md5ext: "cd21514d0531fdffb22204e0ec5ed84a.svg",
              dataFormat: "svg",
              rotationCenterX: 240,
              rotationCenterY: 180
            }
          ],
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
          costumes: [
            {
              assetId: "b7853f557e4426412e64bb3da6531a99",
              name: "コスチューム1",
              md5ext: "b7853f557e4426412e64bb3da6531a99.svg",
              dataFormat: "svg",
              rotationCenterX: 48,
              rotationCenterY: 50
            }
          ],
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
    }
  },

  // ==================== DEFAULT ASSETS ====================
  defaultAssets: {
    blankBackdrop: {
      svg: '<svg version="1.1" width="480" height="360" viewBox="0 0 480 360" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="480" height="360" fill="#ffffff"/></svg>',
      rotationCenterX: 240,
      rotationCenterY: 180
    },
    blankSprite: {
      svg: '<svg version="1.1" width="96" height="100" viewBox="0 0 96 100" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="50" r="40" fill="#855CD6" stroke="#5E3F99" stroke-width="4"/></svg>',
      rotationCenterX: 48,
      rotationCenterY: 50
    }
  }
};

// 全ブロックを平坦化したリストを生成
window.SCRATCH_BLOCKS_DATA.allBlocks = [];
for (const [categoryKey, category] of Object.entries(window.SCRATCH_BLOCKS_DATA.blocks)) {
  for (const block of category.blocks) {
    window.SCRATCH_BLOCKS_DATA.allBlocks.push({
      ...block,
      category: category.category,
      categoryKey: categoryKey,
      color: category.color,
      extensionId: category.extensionId
    });
  }
}

console.log('Scratch Blocks Data loaded:', window.SCRATCH_BLOCKS_DATA.allBlocks.length, 'blocks');
