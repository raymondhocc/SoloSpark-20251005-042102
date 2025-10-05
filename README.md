# SoloSpark AI

A visually stunning guide to building a profitable solo business using the power of AI.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/raymondhocc/SoloSpark-20251005-042102)

SoloSpark AI is a visually stunning, single-page web application designed to be an elegant and concise guide for aspiring solo entrepreneurs. It distills the key principles of building a profitable one-person business by leveraging Artificial Intelligence. The application is structured as a linear, scrollable journey, breaking down the process into digestible, actionable steps.

Each section is meticulously designed with a minimalist aesthetic, featuring clean typography, generous white space, and subtle, delightful micro-interactions to enhance the user experience. The content covers the entire lifecycle of a solo business, from niche identification and market research to crafting compelling offers, and using AI for marketing and operational efficiency. The goal is to provide a beautiful, inspiring, and informative resource that empowers individuals to start and grow their own ventures.

## ✨ Key Features

-   **Comprehensive Guide:** A step-by-step journey covering the essentials of building a solo business with AI.
-   **Minimalist Design:** A clean, uncluttered, and visually striking interface that focuses on content clarity.
-   **Responsive Perfection:** Flawless layouts across all device sizes, from mobile phones to large desktops.
-   **Interactive Polish:** Smooth, scroll-based animations and micro-interactions that create an engaging user experience.
-   **Actionable Content:** Distills key principles into digestible steps, from niche identification to operational efficiency.
-   **Built on Modern Tech:** Leverages a high-performance stack for a fast and reliable experience.

## 🚀 Technology Stack

-   **Framework:** React (with Vite)
-   **Styling:** Tailwind CSS
-   **UI Components:** shadcn/ui
-   **Animations:** Framer Motion
-   **Icons:** Lucide React
-   **Deployment:** Cloudflare Workers
-   **Language:** TypeScript

## 🛠️ Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Bun](https://bun.sh/) installed on your machine.
-   A Cloudflare account.

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/solospark_ai.git
    cd solospark_ai
    ```

2.  **Install dependencies:**
    ```bash
    bun install
    ```

3.  **Set up environment variables:**

    Create a `.dev.vars` file in the root of the project and add your Cloudflare AI Gateway credentials. While this specific project is static, the underlying template is configured for AI capabilities.

    ```ini
    # .dev.vars

    CF_AI_BASE_URL="https://gateway.ai.cloudflare.com/v1/YOUR_ACCOUNT_ID/YOUR_GATEWAY_ID/openai"
    CF_AI_API_KEY="your-cloudflare-api-key"
    ```

### Running Locally

To start the development server, run the following command:

```bash
bun dev
```

The application will be available at `http://localhost:3000`.

## 🔧 Development

The main application logic and content are located in a single file for simplicity.

-   `src/pages/HomePage.tsx`: This file contains the entire single-page application, including all sections, text content, and layout structure. Modify this file to change the content or design of the guide.

The project uses `shadcn/ui`, so you can easily add new components by running the `shadcn-ui` CLI. All available components are located in `src/components/ui`.

## ☁️ Deployment

This project is designed for seamless deployment to Cloudflare's global network.

1.  **Login to Cloudflare:**
    If you haven't already, log in to your Cloudflare account via the command line:
    ```bash
    bunx wrangler login
    ```

2.  **Deploy the application:**
    Run the deploy script, which will build the application and deploy it to your Cloudflare account.
    ```bash
    bun run deploy
    ```

    Wrangler will handle the process of uploading your assets and deploying the worker.

3.  **One-Click Deploy:**

    Alternatively, you can deploy this project to Cloudflare with a single click.

    [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/raymondhocc/SoloSpark-20251005-042102)

4.  **Configure Secrets (for AI features):**

    If you extend the application to use the built-in AI capabilities, you must configure your secrets in the Cloudflare dashboard rather than using `.dev.vars`.

    Go to your Worker in the Cloudflare Dashboard -> Settings -> Variables and add the `CF_AI_API_KEY` as an encrypted secret.