
'use server';

import { enhanceBioWithAI } from '@/ai/flows/enhance-bio-with-ai';
import { z } from 'zod';

export async function handleEnhanceBio(currentBio: string) {
  try {
    const result = await enhanceBioWithAI({ bio: currentBio });
    return { success: true, enhancedBio: result.enhancedBio };
  } catch (error) {
    console.error('Error enhancing bio:', error);
    return { success: false, error: 'Failed to enhance bio.' };
  }
}

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export type ContactFormState = {
  message: string;
  status: 'success' | 'error' | 'idle';
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
};

export async function handleContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      status: 'error',
      message: 'Please correct the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    // Here you would typically send an email or save to a database.
    // For this example, we'll just log the data.
    console.log('Contact form submitted:');
    console.log('Name:', validatedFields.data.name);
    console.log('Email:', validatedFields.data.email);
    console.log('Message:', validatedFields.data.message);

    return {
      status: 'success',
      message: 'Thank you for your message! I will get back to you soon.',
    };
  } catch (error) {
    console.error('Contact form submission error:', error);
    return {
      status: 'error',
      message: 'An unexpected error occurred. Please try again.',
    };
  }
}
