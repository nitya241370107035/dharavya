
// src/ai/flows/narration-audio-flow.ts
'use server';

/**
 * @fileOverview An AI flow for generating a narration script for a monument and converting it to audio.
 * 
 * - generateNarrationAndAudio - A function that creates a script from monument details and returns the script and audio.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import wav from 'wav';
import { googleAI } from '@genkit-ai/googleai';

const NarrationAudioInputSchema = z.object({
  name: z.string().describe('The name of the monument.'),
  history: z.string().describe('The history of the monument.'),
  architecture: z.string().describe('The architecture of the monument.'),
  funFacts: z.string().describe('Fun facts about the monument.'),
});
type NarrationAudioInput = z.infer<typeof NarrationAudioInputSchema>;

const NarrationAudioOutputSchema = z.object({
  script: z.string().describe('A combined, flowing narration script.'),
  audio: z.string().describe("A data URI of the generated audio in WAV format. Expected format: 'data:audio/wav;base64,<encoded_data>'."),
});
export type NarrationAudioOutput = z.infer<typeof NarrationAudioOutputSchema>;


export async function generateNarrationAndAudio(input: NarrationAudioInput): Promise<NarrationAudioOutput> {
  return narrationAudioFlow(input);
}

const narrationPrompt = ai.definePrompt({
    name: 'narrationScriptPrompt',
    input: { schema: NarrationAudioInputSchema },
    output: { schema: z.object({ script: z.string() }) },
    prompt: `You are an expert storyteller and tour guide for "Monumental India". Your task is to combine the provided details about a monument into a single, engaging, and conversational narration script.

The script should flow naturally from one topic to the next. Start by introducing the monument. Then, weave together its history, its architectural marvels, and finally, share some interesting fun facts.

Keep the tone friendly and informative. The script will be used for a text-to-speech feature in an AR app.

Monument Name: {{{name}}}
History: {{{history}}}
Architecture: {{{architecture}}}
Fun Facts: {{{funFacts}}}

Combine these points into a single, cohesive paragraph for the narration script.`,
});

async function toWav(pcmData: Buffer, channels = 1, rate = 24000, sampleWidth = 2): Promise<string> {
    return new Promise((resolve, reject) => {
      const writer = new wav.Writer({
        channels,
        sampleRate: rate,
        bitDepth: sampleWidth * 8,
      });
  
      const bufs: any[] = [];
      writer.on('error', reject);
      writer.on('data', (d) => bufs.push(d));
      writer.on('end', () => resolve(Buffer.concat(bufs).toString('base64')));
  
      writer.write(pcmData);
      writer.end();
    });
}

const narrationAudioFlow = ai.defineFlow(
  {
    name: 'narrationAudioFlow',
    inputSchema: NarrationAudioInputSchema,
    outputSchema: NarrationAudioOutputSchema,
  },
  async (input) => {
    // 1. Generate the narration script
    const { output: narrationOutput } = await narrationPrompt(input);
    if (!narrationOutput?.script) {
        throw new Error('Failed to generate narration script.');
    }
    const script = narrationOutput.script;

    // 2. Convert the script to speech
    const { media } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Algenib' },
            },
          },
        },
        prompt: script,
      });
  
    if (!media?.url) {
      throw new Error('No audio media returned from the TTS service.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    
    const wavBase64 = await toWav(audioBuffer);

    // 3. Return both script and audio
    return {
      script,
      audio: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);
