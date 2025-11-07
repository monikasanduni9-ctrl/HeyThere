import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBugSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all bugs
  app.get("/api/bugs", async (req, res) => {
    try {
      const bugs = await storage.getAllBugs();
      res.json(bugs);
    } catch (error) {
      console.error("Error fetching bugs:", error);
      res.status(500).json({ error: "Failed to fetch bugs" });
    }
  });

  // Get single bug
  app.get("/api/bugs/:id", async (req, res) => {
    try {
      const bug = await storage.getBug(req.params.id);
      if (!bug) {
        return res.status(404).json({ error: "Bug not found" });
      }
      res.json(bug);
    } catch (error) {
      console.error("Error fetching bug:", error);
      res.status(500).json({ error: "Failed to fetch bug" });
    }
  });

  // Create bug
  app.post("/api/bugs", async (req, res) => {
    try {
      const result = insertBugSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).toString() 
        });
      }

      const bug = await storage.createBug(result.data);
      res.status(201).json(bug);
    } catch (error) {
      console.error("Error creating bug:", error);
      res.status(500).json({ error: "Failed to create bug" });
    }
  });

  // Update bug
  app.patch("/api/bugs/:id", async (req, res) => {
    try {
      const result = insertBugSchema.partial().safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).toString() 
        });
      }

      const bug = await storage.updateBug(req.params.id, result.data);
      if (!bug) {
        return res.status(404).json({ error: "Bug not found" });
      }
      res.json(bug);
    } catch (error) {
      console.error("Error updating bug:", error);
      res.status(500).json({ error: "Failed to update bug" });
    }
  });

  // Delete bug
  app.delete("/api/bugs/:id", async (req, res) => {
    try {
      const success = await storage.deleteBug(req.params.id);
      if (!success) {
        return res.status(404).json({ error: "Bug not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting bug:", error);
      res.status(500).json({ error: "Failed to delete bug" });
    }
  });

  // AI Analysis endpoint
  app.post("/api/bugs/analyze", async (req, res) => {
    try {
      const bugs = await storage.getAllBugs();
      
      // Import OpenAI dynamically
      const OpenAI = (await import("openai")).default;
      const openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });

      // Prepare analysis prompt
      const bugsData = bugs.map(b => ({
        id: b.id,
        title: b.title,
        description: b.description,
        status: b.status,
        responsiblePerson: b.responsiblePerson,
      }));

      const prompt = `Analyze these bug reports and provide a JSON response with:
1. missingFields: array of bugs missing status or responsible person
2. duplicates: array of potential duplicate bugs (similar titles/descriptions)
3. suggestions: array of suggestions for each bug (suggested status, person, summary)

Bug reports:
${JSON.stringify(bugsData, null, 2)}

Return ONLY valid JSON in this exact format:
{
  "missingFields": [{"bugId": "BUG-001", "title": "...", "issues": ["Missing Status"]}],
  "duplicates": [{"bugIds": ["BUG-001", "BUG-002"], "title": "...", "similarity": 95}],
  "suggestions": [{"bugId": "BUG-001", "title": "...", "suggestedStatus": "open", "suggestedPerson": "John Doe", "summary": "..."}]
}`;

      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a QA bug analysis expert. Analyze bug reports and provide structured JSON output.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.7,
      });

      const responseText = completion.choices[0]?.message?.content || "{}";
      
      // Parse the JSON response
      let analysis;
      try {
        analysis = JSON.parse(responseText);
      } catch (parseError) {
        console.error("Failed to parse AI response:", responseText);
        analysis = {
          missingFields: [],
          duplicates: [],
          suggestions: [],
        };
      }

      res.json(analysis);
    } catch (error: any) {
      console.error("Error in AI analysis:", error);
      
      // Check if it's an API key error
      if (error?.status === 401 || error?.message?.includes('API key')) {
        return res.status(401).json({ 
          error: "OpenAI API key not configured. Please add your OPENAI_API_KEY." 
        });
      }
      
      res.status(500).json({ error: "Failed to analyze bugs" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
