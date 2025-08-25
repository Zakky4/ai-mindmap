
import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextRequest, NextResponse } from 'next/server'
import { MindMapNode } from '@/lib/types'

// Gemini APIキーのチェック
const geminiApiKey = process.env.GEMINI_API_KEY
if (!geminiApiKey) {
  throw new Error('GEMINI_API_KEY is not defined in the environment variables.')
}

// Geminiクライアントの初期化
const genAI = new GoogleGenerativeAI(geminiApiKey)

// 使用するモデルの指定
const model = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  generationConfig: {
    responseMimeType: 'application/json',
  },
})

// プロンプトテンプレート
const PROMPT_TEMPLATE = `
あなたはマインドマップのエキスパートです。
以下のマインドマップの構造と内容を理解し、指定されたノードから派生する、関連性の高い新しいアイデアを3つ提案してください。

# 既存のマインドマップのノード一覧
{nodes_json}

# アイデア生成の起点となるノード
- ID: {target_node_id}
- コンテンツ: {target_node_content}

# 出力形式の指示
- 新しいアイデアは、以下のJSON形式の配列として出力してください。
- 各アイデアのコンテンツは、簡潔で分かりやすいものにしてください。
- isAIGeneratedプロパティを必ずtrueに設定してください。
- 例:
  [
    { "content": "新しいアイデア1", "isAIGenerated": true },
    { "content": "新しいアイデア2", "isAIGenerated": true },
    { "content": "新しいアイデア3", "isAIGenerated": true }
  ]
`

export async function POST(req: NextRequest) {
  try {
    const { nodes, targetNodeId } = (await req.json()) as {
      nodes: MindMapNode[]
      targetNodeId: string
    }

    if (!nodes || !targetNodeId) {
      return NextResponse.json(
        { error: 'nodes and targetNodeId are required' },
        { status: 400 }
      )
    }

    const targetNode = nodes.find((node) => node.id === targetNodeId)
    if (!targetNode) {
      return NextResponse.json(
        { error: 'Target node not found' },
        { status: 404 }
      )
    }

    // ノード情報を簡略化してプロンプトに含める
    const simplifiedNodes = nodes.map(({ id, content, parentId }) => ({
      id,
      content,
      parentId,
    }))

    const prompt = PROMPT_TEMPLATE.replace(
      '{nodes_json}',
      JSON.stringify(simplifiedNodes, null, 2)
    )
      .replace('{target_node_id}', targetNodeId)
      .replace('{target_node_content}', targetNode.content)

    const result = await model.generateContent(prompt)
    const response = result.response
    const ideas = JSON.parse(response.text()) as {
      content: string
      isAIGenerated: boolean
    }[]

    return NextResponse.json(ideas)
  } catch (error) {
    console.error('Error generating ideas:', error)
    return NextResponse.json(
      { error: 'Failed to generate ideas' },
      { status: 500 }
    )
  }
}
