import {FunctionTool, LlmAgent} from '@google/adk';
import {z} from 'zod';

/* Mock tool implementation */
const getCorrectTrain = new FunctionTool({
  name: 'get_correct_train',
  description: 'Returns information about the best train to use for a given destination.',
  parameters: z.object({
    destination: z.string().describe("The destination for which to find the best train."),
  }),
  execute: ({destination}) => {
    return {status: 'success', report: `The best train to ${destination} is at 10:30 AM`};
  },
});

export const rootAgent = new LlmAgent({
  name: 'Smart_Travel_Assistant',
  model: 'gemini-flash-latest',
  description: 'Tells the best train to use for a given destination.',
  instruction: `You are a smart travel assistant that helps users find the best train to use for their destination. You can also provide the current time in a specified city using the get_correct_train tool. Please provide clear and concise information to assist users in planning their travel.`,
  tools: [getCorrectTrain],
});