import { google } from '@ai-sdk/google'
import { generateText } from 'ai'

import { type NextRequest, type NextResponse } from 'next/server'

import { GAME_PROMPTS } from '@/lib/prompt'
import { GAME_CONFIG } from '@/lib/consts'

export async function POST( request: NextRequest ) {
  try {
    const { messages } = await request.json()
    
    const result = await generateText({
      model: google('gemini-1.5-flash'),
      messages,
    })
    
    return Response.json({ text: result.text })
  } catch (error) {
    return Response.json({ error: 'Error generando respuesta' }, { status: 500 })
  }
}