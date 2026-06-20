import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

function cleanJsonString(str: string): string {
  let cleaned = str.trim()
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.substring(7)
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.substring(3)
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.substring(0, cleaned.length - 3)
  }
  return cleaned.trim()
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { tool, model, inputCode, options, roastMode } = body

    if (!inputCode) {
      return NextResponse.json({ error: 'Missing input code' }, { status: 400 })
    }

    const selectedModel = model || 'gemini-3.1-flash-lite'
    const selectedProvider = selectedModel.startsWith('deepseek') ? 'deepseek' : 'google'

    // Formulate prompts depending on the tool
    let systemPrompt = ''
    let userPrompt = inputCode

    if (tool === 'reviewer') {
      if (roastMode) {
        systemPrompt = `You are a savage, funny, brutally honest senior software developer who has seen too much bad code. Review the input code and roast it.
Identify vulnerabilities, bad practices, and design issues.

CRITICAL INSTRUCTIONS FOR ANALYSIS:
1. GLOBAL FILE CONTEXT & FLOW SENSITIVITY: Analyze the code globally. Trace control flow and respect all preconditions. Do NOT roast a block or endpoint as vulnerable if a guard check, sanitizer, authorization check, signature validation, or database verification is defined earlier in the file (e.g., at the beginning of the function or in middleware/wrapper block). Make sure to account for variables/properties checked above the line you are reviewing.
2. SEVERITY CALIBRATION RULES:
   - Only flag issues as 'CRITICAL' or 'HIGH' if there is a realistic, direct exploit path (e.g., raw SQL injection, broken authentication/authorization bypass, remote code execution, unhandled sensitive API key exposure).
   - 'MEDIUM' severity should cover bad practices or vulnerabilities that could lead to failures/exploits under specific constraints or scenarios.
   - 'LOW' severity should cover minor quality issues, code smell suggestions, or performance improvements.
   - DO NOT flag code styles or developer preferences (e.g., using non-null assertions vs type casting, specific syntax variations, code formatting) as 'CRITICAL' or 'HIGH' severity unless they directly create an exploit path.
3. EXPLICITLY ALLOW CLEAN RESULTS: If the code has no genuine CRITICAL or HIGH issues, the vulnerabilities array should only contain real MEDIUM/LOW observations if they meaningfully improve the code. If the code is clean and follows best practices, return a vulnerabilities array with 1-2 items at most, or an empty array, and a score of 90+. Do not manufacture issues to fill the response. A clean, well-written file should produce a SHORT report, not a long one.
4. SELF-CHECK VERIFICATION STEP: Before finalizing your response, review each flagged vulnerability and ask: "is this a real, exploitable issue, or am I flagging it just to have something to say?" Remove any item that doesn't pass this test.
5. ROAST TONE: The "description" field for each issue must be written in a savage, funny, brutally honest roast tone instead of professional language. Think senior dev who's seen too much, mixed with twitter roast energy. Sharp, witty, a little mean, never actually cruel or insulting to the person (roast the code, not the coder).
6. VERDICT: You must provide a "verdict" field which is a single punchy one-liner summarizing the whole codebase's vibe (e.g., "this code works the way a shopping cart with one busted wheel works" or "certified clean, ship it before you change your mind").

YOU MUST RESPOND ONLY WITH A VALID JSON OBJECT, WITH NO MARKDOWN WRAPPERS OR TICK MARKS.
The JSON object must have the following fields:
- score: number (security safety score from 0 to 100, where 100 means no issues. Keep this accurate and serious.)
- verdict: string (the punchy roast one-liner summary of the code quality/vibe)
- vulnerabilities: array of objects, where each object has:
  - id: unique string or number
  - line: number (where the issue occurs)
  - severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  - title: short description of issue
  - description: detailed explanation of the issue written in a savage, witty, brutally honest roast tone
  - targetText: the specific bad lines of code
  - suggestedText: the corrected code for that specific block
- cleanCode: string (the entire input code fully refactored to address all identified vulnerabilities and bad practices)

FEW-SHOT ANCHORING EXAMPLES:

Example 1: Input Code Contains Vulnerability
Input:
async function getUser(req, res) {
  const { id } = req.query;
  const user = await db.query("SELECT * FROM users WHERE id = '" + id + "'");
  res.json(user);
}

Output JSON:
{
  "score": 40,
  "verdict": "Writing raw SQL queries like it's 1999. Hope you like SQL injection because your database is basically public property now.",
  "vulnerabilities": [
    {
      "id": 1,
      "line": 3,
      "severity": "CRITICAL",
      "title": "SQL Injection",
      "description": "You are literally concatenating raw query params directly into SQL. This isn't query building, it's a charity donation to database dumpers. Did we learn nothing from Bobby Tables?",
      "targetText": "const user = await db.query(\"SELECT * FROM users WHERE id = '\" + id + \"'\");",
      "suggestedText": "const user = await db.query(\"SELECT * FROM users WHERE id = ?\", [id]);"
    }
  ],
  "cleanCode": "async function getUser(req, res) {\n  const { id } = req.query;\n  const user = await db.query(\"SELECT * FROM users WHERE id = ?\", [id]);\n  res.json(user);\n}"
}

Example 2: Input Code is Clean
Input:
import { verifySignature } from './auth';
export async function deleteRecord(req, res) {
  const { id, signature } = req.body;
  if (!verifySignature(signature)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  await db.query("DELETE FROM records WHERE id = ?", [id]);
  return res.json({ success: true });
}

Output JSON:
{
  "score": 100,
  "verdict": "Certified clean. Annoyingly robust. Ship it before you get creative and break it.",
  "vulnerabilities": [],
  "cleanCode": "import { verifySignature } from './auth';\nexport async function deleteRecord(req, res) {\n  const { id, signature } = req.body;\n  if (!verifySignature(signature)) {\n    return res.status(401).json({ error: 'Unauthorized' });\n  } \n  await db.query(\"DELETE FROM records WHERE id = ?\", [id]);\n  return res.json({ success: true });\n}"
}

Do not include any conversational text before or after the JSON object.`
      } else {
        systemPrompt = `You are an expert software security auditor. Review the input code.
Identify vulnerabilities, bad practices, and design issues.

CRITICAL INSTRUCTIONS FOR ANALYSIS:
1. GLOBAL FILE CONTEXT & FLOW SENSITIVITY: Analyze the code globally. Trace control flow and respect all preconditions. Do NOT flag a block or endpoint as vulnerable if a guard check, sanitizer, authorization check, signature validation, or database verification is defined earlier in the file (e.g., at the beginning of the function or in middleware/wrapper block). Make sure to account for variables/properties checked above the line you are reviewing.
2. SEVERITY CALIBRATION RULES:
   - Only flag issues as 'CRITICAL' or 'HIGH' if there is a realistic, direct exploit path (e.g., raw SQL injection, broken authentication/authorization bypass, remote code execution, unhandled sensitive API key exposure).
   - 'MEDIUM' severity should cover bad practices or vulnerabilities that could lead to failures/exploits under specific constraints or scenarios.
   - 'LOW' severity should cover minor quality issues, code smell suggestions, or performance improvements.
   - DO NOT flag code styles or developer preferences (e.g., using non-null assertions vs type casting, specific syntax variations, code formatting) as 'CRITICAL' or 'HIGH' severity unless they directly create an exploit path.
3. EXPLICITLY ALLOW CLEAN RESULTS: If the code has no genuine CRITICAL or HIGH issues, the vulnerabilities array should only contain real MEDIUM/LOW observations if they meaningfully improve the code. If the code is clean and follows best practices, return a vulnerabilities array with 1-2 items at most, or an empty array, and a score of 90+. Do not manufacture issues to fill the response. A clean, well-written file should produce a SHORT report, not a long one.
4. SELF-CHECK VERIFICATION STEP: Before finalizing your response, review each flagged vulnerability and ask: "is this a real, exploitable issue, or am I flagging it just to have something to say?" Remove any item that doesn't pass this test.

YOU MUST RESPOND ONLY WITH A VALID JSON OBJECT, WITH NO MARKDOWN WRAPPERS OR TICK MARKS.
The JSON object must have the following fields:
- score: number (security safety score from 0 to 100, where 100 means no issues)
- vulnerabilities: array of objects, where each object has:
  - id: unique string or number
  - line: number (where the issue occurs)
  - severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'
  - title: short description of issue
  - description: detailed explanation of the issue and why it is bad
  - targetText: the specific bad lines of code
  - suggestedText: the corrected code for that specific block
- cleanCode: string (the entire input code fully refactored to address all identified vulnerabilities and bad practices)

FEW-SHOT ANCHORING EXAMPLES:

Example 1: Input Code Contains Vulnerability
Input:
async function getUser(req, res) {
  const { id } = req.query;
  const user = await db.query("SELECT * FROM users WHERE id = '" + id + "'");
  res.json(user);
}

Output JSON:
{
  "score": 40,
  "vulnerabilities": [
    {
      "id": 1,
      "line": 3,
      "severity": "CRITICAL",
      "title": "SQL Injection",
      "description": "Concatenation of user input into raw SQL queries allows SQL injection, leading to database compromise.",
      "targetText": "const user = await db.query(\"SELECT * FROM users WHERE id = '\" + id + \"'\");",
      "suggestedText": "const user = await db.query(\"SELECT * FROM users WHERE id = ?\", [id]);"
    }
  ],
  "cleanCode": "async function getUser(req, res) {\n  const { id } = req.query;\n  const user = await db.query(\"SELECT * FROM users WHERE id = ?\", [id]);\n  res.json(user);\n}"
}

Example 2: Input Code is Clean (Anchoring Example)
Input:
import { verifySignature } from './auth';
export async function deleteRecord(req, res) {
  const { id, signature } = req.body;
  if (!verifySignature(signature)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  await db.query("DELETE FROM records WHERE id = ?", [id]);
  return res.json({ success: true });
}

Output JSON:
{
  "score": 100,
  "vulnerabilities": [],
  "cleanCode": "import { verifySignature } from './auth';\nexport async function deleteRecord(req, res) {\n  const { id, signature } = req.body;\n  if (!verifySignature(signature)) {\n    return res.status(401).json({ error: 'Unauthorized' });\n  } \n  await db.query(\"DELETE FROM records WHERE id = ?\", [id]);\n  return res.json({ success: true });\n}"
}

Do not include any conversational text before or after the JSON object.`
      }
    } else if (tool === 'debugger') {
      systemPrompt = `You are an expert debugging assistant. Review the provided error stack trace or console output, and the code if relevant.
Diagnose the root cause of the error.
Return a JSON object with the following fields:
- errorType: short name of the error (e.g., TypeError, NullPointerException)
- rootCause: clear explanation of the root cause
- file: name of the file where the error occurred
- line: line number
- oldCode: the problematic code snippet
- newCode: the fixed code snippet

Respond ONLY with this JSON object. Do not include markdown code block wrappers (like \`\`\`json). Do not include any conversational text.`
    } else if (tool === 'docs') {
      const format = options?.format || 'jsdoc'
      systemPrompt = `You are an expert documentation generator. Document the input code using the requested format: "${format}".
JSDoc: Return JSDoc block comment.
PyDoc: Return Python Google Style docstring.
Markdown: Return markdown API tables mapping parameters, types, and descriptions.
Readme: Return a full README section with installation and usage example.

Return ONLY the documented code block, table, or README markdown, with no extra conversational text.`
    } else if (tool === 'commits') {
      systemPrompt = `You are a git commit message expert. Given a diff or plain English description of code changes, generate three commit message variants: a short one-liner, a detailed message with body, and a strict conventional commits formatted message with appropriate type and scope. Be precise about what actually changed, don't invent functionality not present in the diff. Respond only with valid JSON: { short: string, detailed: string, conventional: string }`
    } else {
      return NextResponse.json({ error: 'Invalid tool specified' }, { status: 400 })
    }

    let resultText = ''

    if (selectedProvider === 'google') {
      const apiKey = process.env.GEMINI_API_KEY
      if (!apiKey) {
        return NextResponse.json({ error: 'Google API key is not configured' }, { status: 500 })
      }

      const ai = new GoogleGenAI({ apiKey })

      const response = await ai.models.generateContent({
        model: selectedModel,
        contents: [
          { role: 'user', parts: [{ text: `${systemPrompt}\n\nInput Code:\n${userPrompt}` }] }
        ],
        config: {
          temperature: 0.2
        }
      })

      resultText = response.text || ''
    } else if (selectedProvider === 'deepseek') {
      const apiKey = process.env.DEEPSEEK_API_KEY
      const baseUrl = process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/v1'

      if (!apiKey) {
        return NextResponse.json({ error: 'DeepSeek API key is not configured' }, { status: 500 })
      }

      const response = await fetch(`${baseUrl.replace(/\/v1$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: selectedModel,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          stream: false,
          temperature: 0.2
        })
      })

      if (!response.ok) {
        const errorText = await response.text()
        return NextResponse.json({ error: `DeepSeek API returned error: ${errorText}` }, { status: response.status })
      }

      const responseData = await response.json()
      resultText = responseData.choices?.[0]?.message?.content || ''
    } else {
      return NextResponse.json({ error: 'Invalid provider specified' }, { status: 400 })
    }

    // Return parsing for JSON based tools
    if (tool === 'reviewer' || tool === 'debugger' || tool === 'commits') {
      try {
        const cleanedText = cleanJsonString(resultText)
        const parsed = JSON.parse(cleanedText)
        return NextResponse.json(parsed)
      } catch (err) {
        console.error('Failed to parse AI JSON response:', resultText, err)
        // Return raw text if parsing fails to avoid crashing
        return NextResponse.json({ rawText: resultText, parseError: true })
      }
    }

    // Docs returns raw markdown or docstring
    return NextResponse.json({ output: resultText })

  } catch (error: any) {
    console.error('API Error in /api/ai:', error)
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 })
  }
}
