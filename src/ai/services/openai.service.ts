import {Injectable} from '@nestjs/common';
import {OpenAI} from "openai";
import {ConfigService} from "@nestjs/config";
import {Env} from "../../../.env.model";

@Injectable()
export class OpenaiService {
  private openai: OpenAI

  constructor(
    configService: ConfigService<Env>
  ) {
    const apiKey = configService.get('OPEN_AI_KEY', {infer: true});
    if (!apiKey) throw new Error('OPEN_AI_KEY is not defined in environment variables');
    this.openai = new OpenAI({
      apiKey: apiKey
    });
  }

  async generateText(prompt: string): Promise<string> {
    const response = await this.openai.responses.create({
      model: "gpt-4o-mini",
      instructions: 'You are a helpful assistant that generates summaries for blog posts. Keep the summary under 200 characters.',
      input: prompt
    });
    return response.output_text;
  }

  async generateImage(text: string): Promise<string> {
    const prompt = `Create a image that represents the following concept in a creative and engaging way: ${text}. The image should be suitable for use as a blog post.`;
    const response = await this.openai.images.generate({
      model: "dall-e-3",
      prompt: prompt,
      quality: "standard",
      response_format: "url",
    });
    if (!response.data?.[0]?.url) {
      throw new Error('Failed to generate image');
    }
    return response.data[0].url;
  }
}
