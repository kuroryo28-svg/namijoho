const DATA = {
  "pair": "USD/JPY",
  "rate": "162.32",
  "stamp": "12/31 (木) 10:14 JST",
  "condition": "ふつう",
  "note": "朝から動く。9時が山。水に大きいのが来る。",
  "size_pips": 65,
  "size_vs_norm": "平年比 0.9",
  "face": "ぐちゃぐちゃ",
  "face_sub": "ヒゲだらけ・入らない方が",
  "best": "9–12時",
  "best_sub": "東京",
  "hourly": [
    94,
    79,
    67,
    64,
    62,
    54,
    55,
    69,
    69,
    100,
    94,
    80,
    70,
    66,
    70,
    79,
    89,
    89,
    78,
    67,
    66,
    76,
    98,
    99
  ],
  "best_from": 9,
  "best_to": 12,
  "norm_line": 76,
  "sessions": [
    {
      "label": "東京",
      "on": true
    },
    {
      "label": "ロンドン",
      "on": false
    },
    {
      "label": "NY 重複",
      "on": false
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
      "when": "12/31",
      "text": "12月のFOMC議事録「追加利上げほぼ全員支持…0．5％引き上げの言及も」"
    },
    {
      "tag": "小さめ",
      "cls": "t-min",
      "when": "12/31",
      "text": "ドル円、162.40円近辺 豪・NZも休場で動意に乏しい｜FX・為替ニュース"
    },
    {
      "tag": "織り込み進行",
      "cls": "t-in",
      "when": "12/30",
      "text": "東京為替見通し＝ドル円、年末の流動性低下で乱高下も 年明けの米国売りに警戒(トレーダーズ・ウェブ)"
    },
    {
      "tag": "上は風が強い",
      "cls": "t-wind",
      "when": "12/30",
      "text": "ドル円、１６２円台前半に下落 介入に神経質に 議事録は想定通りタカ派＝ＮＹ為替概況 -"
    }
  ],
  "week": [
    {
      "d": "金",
      "date": "1/1",
      "size": 78,
      "lo": 48,
      "hi": 102,
      "c": "ふつう"
    },
    {
      "d": "月",
      "date": "1/4",
      "size": 71,
      "lo": 51,
      "hi": 97,
      "c": "ふつう"
    },
    {
      "d": "火",
      "date": "1/5",
      "size": 79,
      "lo": 55,
      "hi": 122,
      "c": "ふつう"
    },
    {
      "d": "水",
      "date": "1/6",
      "size": 82,
      "lo": 57,
      "hi": 128,
      "c": "いい"
    },
    {
      "d": "木",
      "date": "1/7",
      "size": 89,
      "lo": 62,
      "hi": 132,
      "c": "いい"
    }
  ],
  "forecast_abstain": true,
  "forecast_reason": "似た並びが過去にない",
  "diag": {
    "library": 508,
    "k": 30,
    "d_k": 10.743,
    "d_k_pct": 91.4,
    "spread": 0.209,
    "oldest": 58,
    "newest": 500,
    "random_med": [
      84,
      97,
      98,
      97,
      86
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
  "tokyo_pips": 15,
  "tokyo_ratio": 0.54,
  "tokyo_ratio_median": 0.46,
  "control_board": "NAGI",
  "recent_actual": [
    {
      "date": "12/22",
      "d": "火",
      "pips": 41
    },
    {
      "date": "12/23",
      "d": "水",
      "pips": 43
    },
    {
      "date": "12/24",
      "d": "木",
      "pips": 32
    },
    {
      "date": "12/28",
      "d": "月",
      "pips": 102
    },
    {
      "date": "12/29",
      "d": "火",
      "pips": 27
    },
    {
      "date": "12/30",
      "d": "水",
      "pips": 67
    },
    {
      "date": "12/31",
      "d": "木",
      "pips": 17
    }
  ],
  "review": [
    {
      "date": "12/21",
      "d": "月",
      "pred": 102,
      "lo": 67,
      "hi": 153,
      "actual": 46,
      "label": "かすった",
      "points": 40,
      "from": "12/19"
    },
    {
      "date": "12/23",
      "d": "水",
      "pred": 80,
      "lo": 48,
      "hi": 103,
      "actual": 43,
      "label": "惜しい",
      "points": 55,
      "from": "12/22"
    },
    {
      "date": "12/24",
      "d": "木",
      "pred": 92,
      "lo": 62,
      "hi": 128,
      "actual": 32,
      "label": "外し",
      "points": 25,
      "from": "12/23"
    },
    {
      "date": "12/28",
      "d": "月",
      "pred": 97,
      "lo": 50,
      "hi": 112,
      "actual": 102,
      "label": "当たり",
      "points": 85,
      "from": "12/25"
    },
    {
      "date": "12/29",
      "d": "火",
      "pred": 82,
      "lo": 48,
      "hi": 105,
      "actual": 27,
      "label": "外し",
      "points": 25,
      "from": "12/28"
    },
    {
      "date": "12/30",
      "d": "水",
      "pred": 84,
      "lo": 67,
      "hi": 112,
      "actual": 67,
      "label": "ニアミス",
      "points": 70,
      "from": "12/29"
    },
    {
      "date": "12/31",
      "d": "木",
      "pred": 86,
      "lo": 60,
      "hi": 128,
      "actual": 17,
      "label": "大外し",
      "points": 10,
      "from": "12/30"
    }
  ],
  "review_avg": 44,
  "selector_revision": 1,
  "sel_rule_version": "SEL-v1",
  "scoring_version": "v1",
  "sel_recommended_board": "HANABI",
  "neighbor_distance": 10.743,
  "neighbor_distance_pct": 91.4,
  "neighbor_k": 30,
  "abstained": true,
  "generated_at": "2026-12-31T01:14:13.779196+00:00"
};
