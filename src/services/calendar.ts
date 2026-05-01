"use server";

export async function generateCalendarLink(title: string, date: string, details: string) {
  // Simple utility to create an Add to Calendar Google link. Doesn't require API key for basic URLs.
  const startDate = date.replace(/-/g, "") + "T090000Z";
  const endDate = date.replace(/-/g, "") + "T100000Z";
  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDate}/${endDate}&details=${encodeURIComponent(details)}`;
  return url;
}
