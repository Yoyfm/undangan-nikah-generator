import { generateInvitationHTML as generateBookTemplate } from './invitationTemplate';
import { generateEnvelopeTemplate } from './templates/envelopeTemplate';
import { generateVogueTemplate } from './templates/vogueTemplate';
import { generateKeratonTemplate } from './templates/keratonTemplate';
import { generateStoryTemplate } from './templates/storyTemplate';

export function buildInvitationByTemplate(data, options = { mode: 'preview' }) {
  switch (data.templateId) {
    case 'envelope':
      return generateEnvelopeTemplate(data, options);
    case 'vogue':
      return generateVogueTemplate(data, options);
    case 'keraton':
      return generateKeratonTemplate(data, options);
    case 'story':
      return generateStoryTemplate(data, options);
    case 'book':
    default:
      return generateBookTemplate(data, options);
  }
}
