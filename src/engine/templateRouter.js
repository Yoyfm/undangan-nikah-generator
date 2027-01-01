import { generateInvitationHTML as generateBookTemplate } from './invitationTemplate';
import { generateEnvelopeTemplate } from './templates/envelopeTemplate';
import { generateNatureTemplate } from './templates/natureTemplate';
import { generateMinangTemplate } from './templates/minangTemplate';

export function buildInvitationByTemplate(data, options = { mode: 'preview' }) {
  switch (data.templateId) {
    case 'envelope':
      return generateEnvelopeTemplate(data, options);
    case 'nature':
      return generateNatureTemplate(data, options);
    case 'minang':
      return generateMinangTemplate(data, options);
    case 'book':
    default:
      return generateBookTemplate(data, options);
  }
}
