"use server";

export async function withFallback<T>(
  apiCall: () => Promise<T>,
  mockData: T,
  forceMock: boolean = false
): Promise<{ data: T; source: "live" | "mock" }> {
  if (forceMock || process.env.NEXT_PUBLIC_USE_MOCKS === "true") {
    // Simulate network delay for realistic mock experience
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { data: mockData, source: "mock" };
  }

  try {
    const result = await apiCall();
    return { data: result, source: "live" };
  } catch (error) {
    console.error("API call failed, falling back to mock data:", error);
    return { data: mockData, source: "mock" };
  }
}
