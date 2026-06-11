const { Configuration, OpenAIApi } = require('openai');

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

// Property types that the AI can identify
const PROPERTY_TYPES = [
  'building',
  'house',
  'apartment',
  'land',
  'cafe',
  'restaurant',
  'commercial',
  'retail',
  'office',
  'park',
  'school',
  'hospital',
  'industrial'
];

/**
 * Use AI to identify property type based on location and context
 */
const identifyPropertyType = async (latitude, longitude, address) => {
  try {
    const prompt = `
Based on the following location information, identify what type of property or area this is:

Latitude: ${latitude}
Longitude: ${longitude}
Address: ${address?.display_name || 'Unknown'}

Property Types to choose from: ${PROPERTY_TYPES.join(', ')}

Respond in JSON format with:
{
  "type": "[property type]",
  "confidence": [0-1],
  "description": "brief description"
}
`;

    const response = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [{
        role: 'user',
        content: prompt
      }],
      temperature: 0.5,
      max_tokens: 200
    });

    const content = response.data.choices[0].message.content;
    const parsed = JSON.parse(content);

    return {
      type: parsed.type || 'unknown',
      confidence: parsed.confidence || 0.5,
      description: parsed.description || ''
    };
  } catch (error) {
    console.error('AI Service Error:', error);
    return {
      type: 'unknown',
      confidence: 0,
      description: 'Unable to identify property type'
    };
  }
};

module.exports = {
  identifyPropertyType
};
