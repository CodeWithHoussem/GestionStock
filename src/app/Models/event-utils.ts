// event-utils.ts
import { EventInput, EventApi } from '@fullcalendar/core';

let eventGuid = 0;
const TODAY_STR = new Date().toISOString().replace(/T.*$/, ''); // YYYY-MM-DD of today

export interface CustomEventInput extends EventInput {
  type: string; // Add a type property for event type
}

// Adding a default event to demonstrate
export const INITIAL_EVENTS: CustomEventInput[] = [
  {
    id: createEventId(),
    title: 'Initial Event',
    start: TODAY_STR,
    allDay: true,
    type: 'default', // Set a default type for initial events
  },
];

export function createEventId() {
  return String(eventGuid++);
}
