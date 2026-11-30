const DATA = {
  "pair": "USD/JPY",
  "rate": "159.39",
  "stamp": "11/30 (月) 11:05 JST",
  "condition": "ふつう",
  "note": "朝から動く。21時から上がる。水に大きいのが来る。",
  "size_pips": 71,
  "size_vs_norm": "平年比 1.0",
  "face": "ぐちゃぐちゃ",
  "face_sub": "ヒゲだらけ・入らない方が",
  "best": "21–24時",
  "best_sub": "NY 重複",
  "hourly": [
    89,
    75,
    65,
    67,
    57,
    48,
    53,
    58,
    68,
    100,
    92,
    79,
    67,
    63,
    69,
    87,
    90,
    90,
    76,
    67,
    71,
    87,
    94,
    98
  ],
  "best_from": 21,
  "best_to": 24,
  "norm_line": 75,
  "sessions": [
    {
      "label": "東京",
      "on": false
    },
    {
      "label": "ロンドン",
      "on": false
    },
    {
      "label": "NY 重複",
      "on": true
    },
    {
      "label": "NY 後半",
      "on": false
    }
  ],
  "sources": [
    {
      "tag": "大うねり",
      "cls": "t-big",
      "when": "11/30",
      "text": "日銀総裁、利上げ時期明言せず 金融環境は「引き続き緩和的」"
    },
    {
      "tag": "小さめ",
      "cls": "t-min",
      "when": "11/30",
      "text": "東京外国為替市場概況・10時 ドル円、伸び悩み(トレーダーズ・ウェブ)"
    },
    {
      "tag": "上は風が強い",
      "cls": "t-wind",
      "when": "11/30",
      "text": "ドル円じり高160円台定着か？12月FOMCに注目！ 米株高がドル高要因に。161円超から為替介入警戒。"
    },
    {
      "tag": "織り込み進行",
      "cls": "t-in",
      "when": "11/29",
      "text": "【本日の見通し】ドル円の地合いは上方向か"
    }
  ],
  "week": [
    {
      "d": "火",
      "date": "12/1",
      "size": 80,
      "lo": 48,
      "hi": 113,
      "c": "ふつう"
    },
    {
      "d": "水",
      "date": "12/2",
      "size": 83,
      "lo": 56,
      "hi": 100,
      "c": "いい"
    },
    {
      "d": "木",
      "date": "12/3",
      "size": 79,
      "lo": 49,
      "hi": 93,
      "c": "ふつう"
    },
    {
      "d": "金",
      "date": "12/4",
      "size": 85,
      "lo": 57,
      "hi": 119,
      "c": "いい"
    },
    {
      "d": "月",
      "date": "12/7",
      "size": 84,
      "lo": 49,
      "hi": 127,
      "c": "いい"
    }
  ],
  "forecast_abstain": true,
  "forecast_reason": "似た並びが過去にない",
  "diag": {
    "library": 507,
    "k": 30,
    "d_k": 13.531,
    "d_k_pct": 93.2,
    "spread": 0.188,
    "oldest": 5,
    "newest": 500,
    "random_med": [
      97,
      92,
      111,
      93,
      99
    ]
  },
  "pick": {
    "name": "HANABI",
    "reason": "予報が不確か。迷ったら空振りの安いほう"
  },
  "boards": [
    "HANABI",
    "WATERMAN",
    "NAGI"
  ],
  "confidence": "低い",
  "wave_tercile": "mid",
  "tokyo_pips": 27,
  "tokyo_ratio": 1.0,
  "tokyo_ratio_median": 0.45,
  "control_board": "WATERMAN",
  "recent_actual": [
    {
      "date": "11/20",
      "d": "金",
      "pips": 128
    },
    {
      "date": "11/23",
      "d": "月",
      "pips": 68
    },
    {
      "date": "11/24",
      "d": "火",
      "pips": 80
    },
    {
      "date": "11/25",
      "d": "水",
      "pips": 83
    },
    {
      "date": "11/26",
      "d": "木",
      "pips": 37
    },
    {
      "date": "11/27",
      "d": "金",
      "pips": 45
    },
    {
      "date": "11/30",
      "d": "月",
      "pips": 27
    }
  ],
  "review": [
    {
      "date": "11/20",
      "d": "金",
      "pred": 86,
      "lo": 48,
      "hi": 113,
      "actual": 128,
      "label": "惜しい",
      "points": 55,
      "from": "11/19"
    },
    {
      "date": "11/23",
      "d": "月",
      "pred": 80,
      "lo": 48,
      "hi": 112,
      "actual": 68,
      "label": "当たり",
      "points": 85,
      "from": "11/20"
    },
    {
      "date": "11/24",
      "d": "火",
      "pred": 85,
      "lo": 48,
      "hi": 112,
      "actual": 80,
      "label": "ドンピシャ",
      "points": 100,
      "from": "11/23"
    },
    {
      "date": "11/25",
      "d": "水",
      "pred": 105,
      "lo": 78,
      "hi": 154,
      "actual": 83,
      "label": "当たり",
      "points": 85,
      "from": "11/24"
    },
    {
      "date": "11/26",
      "d": "木",
      "pred": 104,
      "lo": 68,
      "hi": 125,
      "actual": 37,
      "label": "外し",
      "points": 25,
      "from": "11/25"
    },
    {
      "date": "11/27",
      "d": "金",
      "pred": 79,
      "lo": 62,
      "hi": 126,
      "actual": 45,
      "label": "かすった",
      "points": 40,
      "from": "11/26"
    },
    {
      "date": "11/30",
      "d": "月",
      "pred": 96,
      "lo": 57,
      "hi": 120,
      "actual": 27,
      "label": "大外し",
      "points": 10,
      "from": "11/27"
    }
  ],
  "review_avg": 57,
  "selector_revision": 1,
  "sel_rule_version": "SEL-v1",
  "scoring_version": "v1",
  "sel_recommended_board": "HANABI",
  "neighbor_distance": 13.531,
  "neighbor_distance_pct": 93.2,
  "neighbor_k": 30,
  "abstained": true,
  "generated_at": "2026-11-30T02:05:56.608546+00:00"
};
