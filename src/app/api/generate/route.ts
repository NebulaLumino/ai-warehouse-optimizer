import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { warehouseDimensions, productCategories, pickFrequency, dockPositions, safetyRules } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://api.deepseek.com/v1',
    });

    const prompt = `You are an expert warehouse layout and logistics optimization analyst. Generate a comprehensive warehouse layout and inventory placement plan based on the following inputs:

**Warehouse Information:**
- Warehouse Dimensions: ${warehouseDimensions}
- Product Categories & SKU Count: ${productCategories}
- Pick Frequency (ABC analysis): ${pickFrequency}
- Receiving & Shipping Dock Positions: ${dockPositions}
- Safety Rules & Restrictions: ${safetyRules}

Generate a detailed report with:

## 🏭 Zone Layout Description
Define the warehouse in distinct zones:
- Receiving zone — where inbound goods are unloaded and inspected
- Storage zones — bulk storage, reserve storage, forward pick area
- Pick & pack zone — where orders are assembled
- Value-added services zone — labeling, kitting, returns processing
- Shipping zone — outbound staging and loading
- Office/admin area
- Describe the recommended placement and flow between zones

## 📦 SKU Placement Recommendations
Provide specific placement guidance:
- Which SKUs should be placed near the dock (fast movers, heavy items)
- Which SKUs should be in the back (slow movers, reserve stock)
- Cold storage or hazmat zones if applicable
- Vertical storage recommendations
- Slotting optimization by weight and size

## 🔀 Flow Diagram Notes (Text-Based)
Describe the ideal material flow with a text-based diagram:
- Receiving → QC → Storage → Pick → Pack → Ship flow
- One-way flow recommendations to avoid congestion
- Cross-docking opportunities
- Return flow placement

## 📏 Aisle Width & Rack Specifications
Recommend:
- Minimum aisle widths for different equipment (forklifts, pickers, reach trucks)
- Rack type recommendations (pallet racking, shelving, mezzanine)
- Vertical space utilization strategy
- Clear height recommendations

## 🛡️ Safety & Compliance Notes
Address:
- Fire exit and egress path requirements
- Forklift traffic separation from pedestrian areas
- Load limits per rack level
- Required clearances around sprinklers
- Hazmat storage compliance

Format everything clearly with markdown tables, text-based diagrams (ASCII art where helpful), and organized sections.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 3000,
    });

    return NextResponse.json({ report: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error('Generate error:', error);
    return NextResponse.json({ error: 'Failed to generate report' }, { status: 500 });
  }
}
