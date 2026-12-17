import { tool } from "@openai/agents";
import { z } from "zod";

import { searchFlights, searchHotels } from "../data/mock-travel";
import type { TripContext } from "../context";

export const searchFlightsTool = tool<
    z.ZodObject<{
        origin: z.ZodString;
        destination: z.ZodString;
        date: z.ZodString;
        budget: z.ZodNumber;
    }>,
    TripContext
>({
    name: "search_flights",
    description:
        "Search available flights between two cities on a given date within a budget.",
    parameters: z.object({
        origin: z.string().describe("Departure city"),
        destination: z.string().describe("Arrival city"),
        date: z.string().describe("Departure date in YYYY-MM-DD format"),
        budget: z.number().describe("Maximum flight budget in USD"),
    }),
    execute: async (input) => {
        const results = searchFlights(input);
        return JSON.stringify(results, null, 2);
    },
});

export const searchHotelsTool = tool<
    z.ZodObject<{
        destination: z.ZodString;
        checkIn: z.ZodString;
        nights: z.ZodNumber;
        budget: z.ZodNumber;
    }>,
    TripContext
>({
    name: "search_hotels",
    description:
        "Search available hotels at a destination for a number of nights within a budget.",
    parameters: z.object({
        destination: z.string().describe("City to stay in"),
        checkIn: z.string().describe("Check-in date in YYYY-MM-DD format"),
        nights: z.number().describe("Number of nights to stay"),
        budget: z.number().describe("Maximum total hotel budget in USD"),
    }),
    execute: async (input) => {
        const results = searchHotels(input);
        return JSON.stringify(results, null, 2);
    },
});

export const travelTools = [searchFlightsTool, searchHotelsTool];