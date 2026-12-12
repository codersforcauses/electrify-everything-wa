import { EventTypeFilter, useEvents } from "@/hooks/useEvents";

import EventsClient from "./events-client";

export default function EventsSection() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Tabs + filter/calendar row */}
      <div className="mb-8 mt-24 rounded-2xl bg-amber-100 px-8 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.8fr_1.2fr]">
          {/* Left */}
          <div>
            <h1 className="max-w-xs text-4xl font-bold leading-tight text-gray-900">
              Lorem Ipsum Dolor Sit Amet...
            </h1>
          </div>

          {/* Right */}
          <div className="md:pt-8">
            <p className="max-w-xl text-xl font-semibold leading-8 text-gray-800">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. In
              gravida turpis purus, at faucibus turpis feugiat quis. Praesent
              non tortor rutrum, metus. Fusce ac nunc lectus.
            </p>
          </div>
        </div>
      </div>
      <EventsClient />
    </div>
  );
}
