import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// Always listen on port 3000 as required by the AI Studio environment container (Nginx proxies 8080 -> 3000)
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Gloria Finance Backend Base URL (https://api.gloriafinance.com.br)
function getGloriaApiBaseUrl(): string {
  const raw = process.env.GLORIA_API_BASE_URL || "https://api.gloriafinance.com.br";
  return raw.trim().replace(/^['"]|['"]$/g, "").replace(/\/+$/, "");
}

async function readRawBody(req: express.Request) {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

function resolveUpstreamUrl(pathOrEndpoint: string): string {
  const baseUrl = getGloriaApiBaseUrl();
  const cleanPath = pathOrEndpoint.startsWith("/") ? pathOrEndpoint : `/${pathOrEndpoint}`;

  if (baseUrl.endsWith("/api/v1") && cleanPath.startsWith("/api/v1")) {
    return `${baseUrl}${cleanPath.slice("/api/v1".length)}`;
  }
  return `${baseUrl}${cleanPath}`;
}

console.log(`[Gloria Server] Using GLORIA_API_BASE_URL: ${getGloriaApiBaseUrl()}`);

// 1. Direct login proxy
app.post("/api/v1/user/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        code: "VALIDATION_ERROR",
        message: "Email and password are required",
      });
    }

    const targetUrl = resolveUpstreamUrl("/api/v1/user/login");
    const apiResponse = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Gloria-Finance-ERP-Web/1.0",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await apiResponse.json();
    return res.status(apiResponse.status).json(data);
  } catch (error: any) {
    console.error("Error in proxy /api/v1/user/login:", error);
    return res.status(500).json({
      code: "PROXY_ERROR",
      message: error?.message || "Error communicating with Gloria Finance API",
    });
  }
});

// 2. Direct refresh token proxy
app.post("/api/v1/user/refresh-token", async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      return res.status(400).json({
        code: "VALIDATION_ERROR",
        message: "refreshToken is required",
      });
    }

    const targetUrl = resolveUpstreamUrl("/api/v1/user/refresh-token");
    const apiResponse = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Gloria-Finance-ERP-Web/1.0",
      },
      body: JSON.stringify({ refreshToken }),
    });

    const data = await apiResponse.json();
    return res.status(apiResponse.status).json(data);
  } catch (error: any) {
    console.error("Error in proxy /api/v1/user/refresh-token:", error);
    return res.status(500).json({
      code: "PROXY_ERROR",
      message:
        error?.message || "Error refreshing token with Gloria Finance API",
    });
  }
});

// 3. Generic Authorized Proxy for all other Gloria Finance API endpoints (/api/v1/*)
// Direct Voucher / Storage Proxy for attachments returned as "YYYY/MM/<uuid>.<ext>"
app.get(
  ["/api/v1/voucher/*", "/api/v1/storage/*", "/api/v1/files/*"],
  async (req, res) => {
    try {
      const rawPath =
        req.params[0] ||
        req.path.replace(/^\/api\/v1\/(voucher|storage|files)\//, "");
      const cleanPath = rawPath.startsWith("/") ? rawPath.slice(1) : rawPath;

      // Potential upstream targets
      const base = getGloriaApiBaseUrl();
      const candidateUrls = [
        `${base}/${cleanPath}`,
        `${base}/api/v1/${cleanPath}`,
        `${base}/storage/${cleanPath}`,
        `https://gloria-finance.s3.sa-east-1.amazonaws.com/${cleanPath}`,
        `https://gloria-finance-vouchers.s3.sa-east-1.amazonaws.com/${cleanPath}`,
        `https://app.gloriafinance.com.br/${cleanPath}`,
        `https://gloriafinance.com.br/${cleanPath}`,
      ];

      const headers: Record<string, string> = {
        "User-Agent": "Gloria-Finance-ERP-Web/1.0",
      };
      if (req.headers.authorization) {
        headers["authorization"] = req.headers.authorization as string;
      }

      for (const url of candidateUrls) {
        try {
          const upstream = await fetch(url, { headers });
          if (upstream.ok) {
            const contentType =
              upstream.headers.get("content-type") ||
              "application/octet-stream";
            res.setHeader("Content-Type", contentType);
            const buffer = await upstream.arrayBuffer();
            return res.status(200).send(Buffer.from(buffer));
          }
        } catch (err) {
          // try next candidate
        }
      }

      return res.status(404).json({
        code: "VOUCHER_NOT_FOUND",
        message: "Comprobante no encontrado en el servidor de archivos",
        path: cleanPath,
      });
    } catch (error: any) {
      console.error("Error fetching voucher:", error);
      return res.status(500).json({
        code: "PROXY_ERROR",
        message: error?.message || "Error al descargar comprobante",
      });
    }
  },
);

app.all("/api/v1/*", async (req, res) => {
  try {
    const targetUrl = resolveUpstreamUrl(req.originalUrl);
    const headers: Record<string, string> = {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36",
      Origin: "https://app.gloriafinance.com.br",
      Referer: "https://app.gloriafinance.com.br/",
    };

    if (req.headers.authorization) {
      headers["authorization"] = req.headers.authorization as string;
    }
    if (req.headers.accept) {
      headers["Accept"] = req.headers.accept as string;
    }
    if (req.headers["content-type"]) {
      headers["content-type"] = req.headers["content-type"] as string;
    }

    const fetchOptions: RequestInit = {
      method: req.method,
      headers,
    };

    if (req.method !== "GET" && req.method !== "HEAD") {
      const contentType = req.headers["content-type"] || "";
      if (
        contentType.includes("multipart/form-data") ||
        contentType.includes("multipart") ||
        contentType.startsWith("image/")
      ) {
        // Forward raw multipart/image bodies, which express.json() does not parse.
        fetchOptions.body = await readRawBody(req);
      } else if (contentType.includes("application/json")) {
        fetchOptions.body = JSON.stringify(req.body);
      } else if (
        req.body &&
        typeof req.body === "object" &&
        !Buffer.isBuffer(req.body)
      ) {
        fetchOptions.body = JSON.stringify(req.body);
      }
    }

    const apiResponse = await fetch(targetUrl, fetchOptions);
    const contentType = apiResponse.headers.get("content-type") || "";

    // Always expose headers needed by browser for downloads
    res.setHeader(
      "Access-Control-Expose-Headers",
      "Content-Disposition, Content-Type, Content-Length",
    );

    if (contentType.includes("application/json")) {
      const data = await apiResponse.json();
      return res.status(apiResponse.status).json(data);
    } else {
      const arrayBuffer = await apiResponse.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      if (contentType) {
        res.setHeader("Content-Type", contentType);
      }
      const contentDisposition = apiResponse.headers.get("content-disposition");
      if (contentDisposition) {
        res.setHeader("Content-Disposition", contentDisposition);
      }
      return res.status(apiResponse.status).send(buffer);
    }
  } catch (error: any) {
    console.error(`Error proxying ${req.method} ${req.originalUrl}:`, error);
    return res.status(500).json({
      code: "PROXY_ERROR",
      message: error?.message || "Error communicating with Gloria Finance API",
    });
  }
});

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "Gloria Finance Web Backend",
    timestamp: new Date().toISOString(),
  });
});

// Gloria AI Financial & Ministerial Assistant
app.post("/api/ai/support-assistant", async (req, res) => {
  try {
    const { message, context } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "GEMINI_API_KEY no está configurada.",
      });
    }

    const ai = new GoogleGenAI();
    const systemInstruction =
      'Eres "Gloria Assistant", el asistente inteligente integrado en la plataforma Gloria Finance (sistema de gestión financiera y administrativa para iglesias).\n' +
      "Tu objetivo es orientar a pastores, tesoreros, líderes de ministerio y administradores con:\n" +
      "- Gestión y control de ingresos (diezmos, ofrendas, votos, campañas).\n" +
      "- Control de egresos, comprobantes, compras y centros de costo.\n" +
      "- Interpretación de reportes como el DRE (Demostrativo de Resultados), flujo de caja y balances.\n" +
      "- Programación de cultos, eventos y coordinación de voluntarios y equipos ministeriales.\n" +
      "- Administración y cuidado del patrimonio e inventario de la iglesia.\n" +
      "Responde de forma cálida, profesional, clara y estructurada en español, citando buenas prácticas de mayordomía financiera y transparencia eclesial.";

    const promptText = `${systemInstruction}\n\nContexto financiero actual:\n${JSON.stringify(
      context || {},
    )}\n\nPregunta del usuario:\n${message}`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: promptText,
            },
          ],
        },
      ],
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Error en asistente Gloria:", error);
    res.status(500).json({
      error:
        error?.message ||
        "Error al procesar la consulta con el Asistente Gloria.",
    });
  }
});

// Dev or Production Vite server mounting
async function startServer() {
  if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (_req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Gloria Finance Web Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
