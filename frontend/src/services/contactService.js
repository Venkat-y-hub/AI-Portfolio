import { apiClient } from './api';

export const contactService = {
  sendMessage: (messageData) => apiClient('/contact', { body: messageData }),
};
